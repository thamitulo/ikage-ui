import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Subject, of } from 'rxjs';
import { catchError, debounceTime, finalize, startWith, switchMap, takeUntil } from 'rxjs/operators';
import { StokvelResponse } from '../../models/stokvel';
import { Checkout, ContributionQuote } from '../../models/wallet';
import { WalletService } from '../../services/wallet/wallet.service';
import { CheckoutDialogComponent, CheckoutDialogData } from '../checkout-dialog/checkout-dialog.component';

export interface ContributionDialogData {
  stokvels: StokvelResponse[];
  preselectedStokvel?: StokvelResponse;
}

/**
 * A contribution to one of the member's stokvels: shows the platform fee, then pays from the wallet
 * when it holds amount + fee, or by card/EFT through Stitch. Closes with {success: true} once paid.
 */
@Component({
  selector: 'app-contribution-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './contribution-dialog.component.html',
  styleUrls: ['./contribution-dialog.component.scss']
})
export class ContributionDialogComponent implements OnInit, OnDestroy {
  form: FormGroup;
  submitting = false;
  success = false;
  quote: ContributionQuote | null = null;
  quoteError: string | null = null;
  private requestId = WalletService.newRequestId();
  private destroy$ = new Subject<void>();

  get stokvels(): StokvelResponse[] {
    return this.data.stokvels ?? [];
  }

  get selectedStokvel(): StokvelResponse | undefined {
    const id = this.form?.get('stokvelId')?.value;
    return this.stokvels.find(s => s.id === id);
  }

  constructor(
    private fb: FormBuilder,
    private wallet: WalletService,
    private dialog: MatDialog,
    private snack: MatSnackBar,
    public dialogRef: MatDialogRef<ContributionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ContributionDialogData
  ) {
    this.form = this.fb.group({
      stokvelId: [data.preselectedStokvel?.id ?? null, Validators.required],
      amount: [data.preselectedStokvel?.monthlyContribution ?? '', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.form.get('stokvelId')!.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(id => {
      const stokvel = this.stokvels.find(s => s.id === id);
      if (stokvel?.monthlyContribution) {
        this.form.get('amount')!.setValue(stokvel.monthlyContribution);
      }
    });
    this.form.valueChanges.pipe(
      startWith(this.form.value),
      debounceTime(300),
      switchMap(({ stokvelId, amount }) => {
        this.requestId = WalletService.newRequestId();
        this.quoteError = null;
        if (!stokvelId || !(amount > 0)) return of(null);
        return this.wallet.quoteContribution(stokvelId, amount).pipe(
          catchError(e => { this.quoteError = e?.error?.message || 'Could not work out the fee.'; return of(null); }));
      }),
      takeUntil(this.destroy$)
    ).subscribe(q => this.quote = q);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  payFromWallet(): void {
    const quote = this.quote;
    if (!quote?.coveredByWallet || this.submitting) return;
    this.submitting = true;
    this.wallet.contributeFromWallet(quote.stokvelId, quote.amount, this.requestId)
      .pipe(finalize(() => this.submitting = false))
      .subscribe({
        next: () => {
          this.success = true;
          this.wallet.changed$.next();
          this.snack.open(`R${quote.amount.toFixed(2)} contributed to ${quote.stokvelName}.`, 'Close', { duration: 4000 });
          this.dialogRef.close({ success: true, stokvelId: quote.stokvelId, amount: quote.amount });
        },
        error: e => this.snack.open(e?.error?.message || 'The contribution failed. Please try again.', 'Close',
          { duration: 5000 })
      });
  }

  payByCard(): void {
    const { stokvelId, amount } = this.form.value;
    if (this.form.invalid || this.submitting) return;
    this.submitting = true;
    this.wallet.payContribution(stokvelId, Number(amount))
      .pipe(finalize(() => this.submitting = false))
      .subscribe({
        next: checkout => {
          this.dialog.open<CheckoutDialogComponent, CheckoutDialogData, Checkout>(CheckoutDialogComponent, {
            data: { checkout, title: `Contribute to ${this.selectedStokvel?.name ?? 'your stokvel'}` },
            width: '480px', maxWidth: '95vw'
          }).afterClosed().subscribe(result => {
            if (result?.status === 'COMPLETED') {
              this.dialogRef.close({ success: true, stokvelId, amount });
            }
          });
        },
        error: e => this.snack.open(e?.error?.message || 'Could not start the payment.', 'Close', { duration: 5000 })
      });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
