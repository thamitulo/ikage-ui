import { Component, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, Subject, Subscription, of, timer } from 'rxjs';
import { catchError, filter, finalize, switchMap, takeUntil, takeWhile } from 'rxjs/operators';
import { MaterialModule } from '../../material.module';
import { StokvelResponse } from '../../models/stokvel';
import { DebitOrder, DebitOrderBlocker, DebitOrderQuote } from '../../models/wallet';
import { WalletService } from '../../services/wallet/wallet.service';

/**
 * The member's DebiCheck debit orders: one per stokvel, collecting the monthly contribution and fee from
 * their verified bank account. Set up -> approve in the banking app -> collected each month.
 */
@Component({
  selector: 'app-debit-orders',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './debit-orders.component.html',
  styleUrls: ['./debit-orders.component.scss']
})
export class DebitOrdersComponent implements OnInit, OnChanges, OnDestroy {
  @Input() stokvels: StokvelResponse[] = [];

  orders: DebitOrder[] = [];
  quote: DebitOrderQuote | null = null;
  settingUp = false;
  busy: Record<string, boolean> = {};
  readonly days = Array.from({ length: 28 }, (_, i) => i + 1);
  form: FormGroup;

  private destroy$ = new Subject<void>();
  private poll?: Subscription;

  constructor(private fb: FormBuilder, private wallet: WalletService, private snack: MatSnackBar) {
    this.form = this.fb.group({
      stokvelId: [null, Validators.required],
      collectionDay: [1, Validators.required],
      idNumber: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]]
    });
  }

  ngOnInit(): void {
    this.load();
    this.form.get('stokvelId')!.valueChanges.pipe(
      filter(id => !!id),
      switchMap(id => this.wallet.debitOrderQuote(id).pipe(catchError(() => of(null)))),
      takeUntil(this.destroy$)
    ).subscribe(q => this.quote = q);
  }

  ngOnChanges(): void {
    if (this.stokvels.length === 1 && !this.form.value.stokvelId) {
      this.form.get('stokvelId')!.setValue(this.stokvels[0].id);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.poll?.unsubscribe();
  }

  get open(): DebitOrder[] {
    return this.orders.filter(o => ['NEW', 'PENDING', 'PROCESSING', 'GRANTED', 'PAUSED'].includes(o.status));
  }

  get past(): DebitOrder[] {
    return this.orders.filter(o => !this.open.includes(o)).slice(0, 5);
  }

  blockerText(b: DebitOrderBlocker): string {
    return {
      NOT_A_MEMBER: 'You need to be an active member of this stokvel.',
      ALREADY_SET_UP: 'You already have a debit order for this stokvel.',
      KYC_REQUIRED: 'Verify your identity first.',
      NO_BANK_ACCOUNT: 'Add your bank account first (Withdraw tab): the debit order is collected from it.',
      BANK_ACCOUNT_NOT_VERIFIED: 'Verify your bank account first (Withdraw tab).'
    }[b];
  }

  statusText(o: DebitOrder): string {
    return ({
      NEW: 'Being set up', PENDING: 'Approve it in your banking app', PROCESSING: 'Your bank is confirming it',
      GRANTED: 'Active', PAUSED: 'Paused by your bank', FAILED: 'Not set up', CANCELLED: 'Cancelled',
      EXPIRED: 'Not approved in time', REVOKED: 'Stopped'
    } as Record<string, string>)[o.status] ?? o.status;
  }

  setUp(): void {
    if (this.form.invalid) return;
    const { stokvelId, collectionDay, idNumber } = this.form.value;
    this.run('setUp', this.wallet.setUpDebitOrder(stokvelId, Number(collectionDay), idNumber), order => {
      this.settingUp = false;
      this.form.reset({ stokvelId: null, collectionDay: 1, idNumber: '' });
      this.quote = null;
      this.upsert(order);
      if (order.approvalUrl) {
        this.approve(order);
      }
    });
  }

  /** Opens the bank's approval page and follows the order until the bank answers. */
  approve(order: DebitOrder): void {
    if (order.approvalUrl) this.wallet.openPaymentPage(order.approvalUrl);
    this.poll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.poll = timer(5000, 5000).pipe(
      switchMap(() => this.wallet.refreshDebitOrder(order.id).pipe(catchError(() => of(null)))),
      filter((o): o is DebitOrder => !!o),
      takeWhile(o => (o.status === 'PENDING' || o.status === 'PROCESSING') && Date.now() < until, true),
      takeUntil(this.destroy$)
    ).subscribe(o => {
      this.upsert(o);
      if (o.status === 'GRANTED') {
        this.snack.open(`Debit order approved: R${o.instalment.toFixed(2)} on day ${o.collectionDay} of each month.`,
          'Close', { duration: 6000 });
      }
    });
  }

  check(order: DebitOrder): void {
    this.run('check-' + order.id, this.wallet.refreshDebitOrder(order.id), o => this.upsert(o));
  }

  cancel(order: DebitOrder): void {
    this.run('cancel-' + order.id, this.wallet.cancelDebitOrder(order.id), o => {
      this.upsert(o);
      this.snack.open('Debit order stopped. Nothing more will be collected.', 'Close', { duration: 5000 });
    });
  }

  private load(): void {
    this.wallet.debitOrders().pipe(catchError(() => of([] as DebitOrder[]))).subscribe(list => this.orders = list);
  }

  private upsert(order: DebitOrder): void {
    const i = this.orders.findIndex(o => o.id === order.id);
    this.orders = i >= 0 ? this.orders.map(o => o.id === order.id ? order : o) : [order, ...this.orders];
  }

  private run<T>(key: string, call: Observable<T>, next: (v: T) => void): void {
    if (this.busy[key]) return;
    this.busy[key] = true;
    call.pipe(finalize(() => this.busy[key] = false)).subscribe({
      next,
      error: e => this.snack.open(e?.error?.message || 'Something went wrong. Please try again.', 'Close', { duration: 6000 })
    });
  }
}
