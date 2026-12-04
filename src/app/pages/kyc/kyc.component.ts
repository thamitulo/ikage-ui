import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription, of, timer } from 'rxjs';
import { catchError, finalize, switchMap, takeWhile } from 'rxjs/operators';
import { MaterialModule } from '../../material.module';
import { KycService, KycStatusResponse } from '../../services/kyc/kyc.service';
import { WalletService } from '../../services/wallet/wallet.service';

const MAX_SELFIE_BYTES = 5 * 1024 * 1024;

/**
 * Identity verification: pay the fee through Stitch, then send the SA ID number and a selfie. VerifyNow
 * checks the selfie is live and matches the Home Affairs photo. ?returnTo=/wallet comes back afterwards.
 */
@Component({
  selector: 'app-kyc',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './kyc.component.html',
  styleUrls: ['./kyc.component.scss']
})
export class KycComponent implements OnInit, OnDestroy {
  status: KycStatusResponse | null = null;
  form: FormGroup;
  selfie: File | null = null;
  selfiePreview: string | null = null;
  selfieError: string | null = null;
  busy = false;
  private poll?: Subscription;

  constructor(
    private fb: FormBuilder,
    private kyc: KycService,
    private wallet: WalletService,
    private router: Router,
    private route: ActivatedRoute,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({ idNumber: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]] });
  }

  ngOnInit(): void {
    this.kyc.loadStatus().subscribe(s => {
      this.status = s;
      if (s.orderStatus === 'AWAITING_PAYMENT') this.followPayment();
    });
  }

  ngOnDestroy(): void {
    this.poll?.unsubscribe();
    if (this.selfiePreview) URL.revokeObjectURL(this.selfiePreview);
  }

  get price(): number {
    return (this.status?.priceCents ?? 3300) / 100;
  }

  /** What to show: start, pay, send details, wait for review, or done. */
  get step(): 'start' | 'pay' | 'details' | 'review' | 'verified' {
    const s = this.status;
    if (!s) return 'start';
    if (s.kycStatus === 'VERIFIED') return 'verified';
    switch (s.orderStatus) {
      case 'AWAITING_PAYMENT': return 'pay';
      case 'PAID': return 'details';
      case 'REVIEW': return 'review';
      default: return 'start';
    }
  }

  start(): void {
    this.busy = true;
    this.kyc.start().pipe(finalize(() => this.busy = false)).subscribe({
      next: s => {
        this.status = s;
        if (s.orderStatus === 'AWAITING_PAYMENT' && s.paymentUrl) {
          this.wallet.openPaymentPage(s.paymentUrl);
          this.followPayment();
        }
      },
      error: e => this.snack.open(e?.error?.message || 'Could not start verification.', 'Close', { duration: 5000 })
    });
  }

  pay(): void {
    if (!this.status?.paymentUrl) return;
    this.wallet.openPaymentPage(this.status.paymentUrl);
    this.followPayment();
  }

  checkNow(): void {
    this.busy = true;
    this.kyc.loadStatus().pipe(finalize(() => this.busy = false)).subscribe(s => this.status = s);
  }

  onSelfie(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.selfieError = null;
    if (this.selfiePreview) URL.revokeObjectURL(this.selfiePreview);
    this.selfie = null;
    this.selfiePreview = null;
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      this.selfieError = 'Use a JPEG, PNG or WebP photo.';
      return;
    }
    if (file.size > MAX_SELFIE_BYTES) {
      this.selfieError = 'The photo must be 5 MB or smaller.';
      return;
    }
    this.selfie = file;
    this.selfiePreview = URL.createObjectURL(file);
  }

  submit(): void {
    const orderId = this.status?.orderId;
    if (this.form.invalid || !this.selfie || !orderId) return;
    this.busy = true;
    this.kyc.submit(orderId, this.form.value.idNumber, this.selfie).pipe(finalize(() => this.busy = false)).subscribe({
      next: s => {
        this.status = s;
        this.snack.open(s.message || 'Submitted.', 'Close', { duration: 6000 });
        if (s.kycStatus === 'VERIFIED') this.wallet.changed$.next();
      },
      error: e => this.snack.open(e?.error?.message || 'Verification failed. Please try again.', 'Close', { duration: 6000 })
    });
  }

  continue(): void {
    const returnTo = this.route.snapshot.queryParamMap.get('returnTo');
    this.router.navigateByUrl(returnTo && returnTo.startsWith('/') ? returnTo : '/dashboard');
  }

  private followPayment(): void {
    this.poll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.poll = timer(4000, 4000).pipe(
      switchMap(() => this.kyc.loadStatus().pipe(catchError(() => of(null)))),
      takeWhile(s => !s || (s.orderStatus === 'AWAITING_PAYMENT' && Date.now() < until), true)
    ).subscribe(s => { if (s) this.status = s; });
  }
}
