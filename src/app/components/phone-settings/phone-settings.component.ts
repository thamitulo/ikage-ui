import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, Subscription, timer } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { MaterialModule } from '../../material.module';
import { PhoneStatus } from '../../models/wallet';
import { WalletService } from '../../services/wallet/wallet.service';
import { UserService } from '../../services/user/user-service.service';

/**
 * The member's mobile number, confirmed with an SMS code. Used for contribution reminders, payout notices and
 * on debit orders.
 */
@Component({
  selector: 'app-phone-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './phone-settings.component.html',
  styleUrls: ['./phone-settings.component.scss']
})
export class PhoneSettingsComponent implements OnInit, OnDestroy {
  status: PhoneStatus | null = null;
  editing = false;
  codeSentTo: string | null = null;
  busy = false;
  /** Seconds until another code can be sent. */
  resendIn = 0;
  numberForm: FormGroup;
  private countdown?: Subscription;
  codeForm: FormGroup;

  constructor(private fb: FormBuilder, private wallet: WalletService, private user: UserService,
              private snack: MatSnackBar) {
    this.numberForm = this.fb.group({
      number: ['', [Validators.required, Validators.pattern(/^(\+?27|0)[6-8]\d[\s-]?\d{3}[\s-]?\d{4}$/)]]
    });
    this.codeForm = this.fb.group({ code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]] });
  }

  ngOnInit(): void {
    this.wallet.phone().subscribe({ next: s => this.status = s, error: () => this.status = null });
  }

  ngOnDestroy(): void {
    this.countdown?.unsubscribe();
  }

  edit(): void {
    this.editing = true;
    this.codeSentTo = null;
    this.numberForm.reset({ number: '' });
  }

  sendCode(): void {
    if (this.numberForm.invalid) return;
    this.call(this.wallet.requestPhoneCode(this.numberForm.value.number), sent => {
      this.codeSentTo = sent.number;
      this.codeForm.reset({ code: '' });
      this.startCountdown(sent.resendInSeconds);
      this.snack.open(`We sent a code to ${sent.number}. It expires in 10 minutes.`, 'Close', { duration: 4000 });
    });
  }

  /** Sends a new code to the same number. */
  resend(): void {
    if (this.resendIn > 0) return;
    this.sendCode();
  }

  private startCountdown(seconds: number): void {
    this.countdown?.unsubscribe();
    this.resendIn = seconds;
    this.countdown = timer(1000, 1000).subscribe(() => {
      this.resendIn = Math.max(0, this.resendIn - 1);
      if (this.resendIn === 0) this.countdown?.unsubscribe();
    });
  }

  confirm(): void {
    if (this.codeForm.invalid) return;
    this.call(this.wallet.confirmPhone(this.codeForm.value.code), s => {
      this.status = s;
      this.editing = false;
      this.codeSentTo = null;
      if (s.number) this.user.updateCachedPhone(s.number);
      this.snack.open('Mobile number confirmed.', 'Close', { duration: 4000 });
    });
  }

  toggleSms(on: boolean): void {
    this.call(this.wallet.setSmsOptIn(on), s => this.status = s);
  }

  remove(): void {
    this.call(this.wallet.removePhone(), () => {
      this.status = { number: null, verified: false, smsOptIn: false, resendInSeconds: 0 };
      this.user.updateCachedPhone(undefined);
    });
  }

  private call<T>(obs: Observable<T>, next: (v: T) => void): void {
    this.busy = true;
    obs.pipe(finalize(() => this.busy = false)).subscribe({
      next,
      error: e => this.snack.open(e?.error?.message || 'Something went wrong. Please try again.', 'Close', { duration: 5000 })
    });
  }
}
