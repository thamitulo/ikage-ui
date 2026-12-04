import { Component, Inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subscription } from 'rxjs';
import { Checkout } from '../../models/wallet';
import { WalletService } from '../../services/wallet/wallet.service';

export interface CheckoutDialogData {
  checkout: Checkout;
  /** e.g. "Top up your wallet". */
  title: string;
}

/**
 * Takes the member through a Stitch payment: shows what they will pay, opens Stitch's page when they
 * click Pay (a click, so pop-up blockers allow it), then follows the payment until Stitch confirms it.
 * Closes with the checkout as it last was.
 */
@Component({
  selector: 'app-checkout-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './checkout-dialog.component.html',
  styleUrls: ['./checkout-dialog.component.scss']
})
export class CheckoutDialogComponent implements OnDestroy {
  checkout: Checkout;
  following = false;
  busy = false;
  error: string | null = null;
  private poll?: Subscription;

  constructor(
    private wallet: WalletService,
    private dialogRef: MatDialogRef<CheckoutDialogComponent, Checkout>,
    @Inject(MAT_DIALOG_DATA) public data: CheckoutDialogData
  ) {
    this.checkout = data.checkout;
    dialogRef.disableClose = true; // close through our buttons, so the caller always gets the result
  }

  get awaiting(): boolean {
    return this.checkout.status === 'AWAITING_PAYMENT';
  }

  async pay(): Promise<void> {
    if (!this.checkout.paymentUrl) return;
    await this.wallet.openPaymentPage(this.checkout.paymentUrl);
    this.startFollowing();
  }

  /** "I've paid": ask now rather than waiting for the next check. */
  checkNow(): void {
    this.busy = true;
    this.wallet.checkout(this.checkout.paymentRef).subscribe({
      next: c => { this.update(c); this.busy = false; },
      error: e => { this.error = message(e); this.busy = false; }
    });
  }

  cancelPayment(): void {
    this.busy = true;
    this.poll?.unsubscribe();
    this.wallet.cancelCheckout(this.checkout.paymentRef).subscribe({
      next: c => { this.update(c); this.busy = false; },
      error: e => { this.error = message(e); this.busy = false; if (this.following) this.startFollowing(); }
    });
  }

  close(): void {
    this.dialogRef.close(this.checkout);
  }

  ngOnDestroy(): void {
    this.poll?.unsubscribe();
  }

  private startFollowing(): void {
    this.following = true;
    this.poll?.unsubscribe();
    this.poll = this.wallet.follow(this.checkout.paymentRef).subscribe({
      next: c => this.update(c),
      error: () => { /* keep the buttons: the member can check again */ }
    });
  }

  private update(c: Checkout): void {
    this.error = null;
    this.checkout = c;
    if (c.status !== 'AWAITING_PAYMENT') {
      this.poll?.unsubscribe();
      this.following = false;
      this.wallet.changed$.next();
    }
  }
}

function message(e: any): string {
  return e?.error?.message || 'Something went wrong. Please try again.';
}
