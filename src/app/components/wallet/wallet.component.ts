import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent } from '@angular/material/paginator';
import { Observable, Subject, Subscription, forkJoin, of, timer } from 'rxjs';
import { catchError, debounceTime, filter, finalize, switchMap, takeUntil, takeWhile } from 'rxjs/operators';
import { MaterialModule } from '../../material.module';
import { StokvelService } from '../../services/stokvel/stokvel.service';
import { UserService } from '../../services/user/user-service.service';
import { WalletService } from '../../services/wallet/wallet.service';
import { StokvelResponse } from '../../models/stokvel';
import {
  BankVerification, Checkout, ContributionQuote, LedgerEntry, PAYOUT_BANKS, Page, WalletSummary, Withdrawal,
  WithdrawalBlocker
} from '../../models/wallet';
import { CheckoutDialogComponent, CheckoutDialogData } from '../checkout-dialog/checkout-dialog.component';
import { DebitOrdersComponent } from '../debit-orders/debit-orders.component';

type WalletTab = 'overview' | 'top-up' | 'contribute' | 'withdraw' | 'history';

const TABS: WalletTab[] = ['overview', 'top-up', 'contribute', 'withdraw', 'history'];

/**
 * The member's wallet: balance, top-ups and contributions through Stitch, withdrawals to their bank
 * account, and the statement. Opens on a tab with ?tab=top-up|contribute|withdraw|history.
 */
@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, MaterialModule, DebitOrdersComponent],
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.scss']
})
export class WalletComponent implements OnInit, OnDestroy {
  activeTab: WalletTab = 'overview';
  readonly banks = PAYOUT_BANKS;
  readonly quickAmounts = [100, 200, 500, 1000];

  summary: WalletSummary | null = null;
  loading = true;
  recent: LedgerEntry[] = [];
  openPayments: Checkout[] = [];
  history: Page<LedgerEntry> | null = null;
  stokvels: StokvelResponse[] = [];
  withdrawalList: Withdrawal[] = [];
  bankCheck: BankVerification | null = null;
  editingBank = false;

  quote: ContributionQuote | null = null;
  quoteError: string | null = null;
  private contributionRequestId = WalletService.newRequestId();

  topUpForm: FormGroup;
  contributeForm: FormGroup;
  bankForm: FormGroup;
  idForm: FormGroup;
  withdrawForm: FormGroup;

  busy: Record<string, boolean> = {};

  private destroy$ = new Subject<void>();
  private bankPoll?: Subscription;

  constructor(
    private fb: FormBuilder,
    private wallet: WalletService,
    private stokvelService: StokvelService,
    private userService: UserService,
    private dialog: MatDialog,
    private snack: MatSnackBar,
    private route: ActivatedRoute
  ) {
    this.topUpForm = this.fb.group({ amount: [null, [Validators.required, Validators.min(10), Validators.max(50000)]] });
    this.contributeForm = this.fb.group({
      stokvelId: [null, Validators.required],
      amount: [null, [Validators.required, Validators.min(1)]]
    });
    this.bankForm = this.fb.group({
      accountHolder: ['', [Validators.required, Validators.minLength(2)]],
      bankName: ['', Validators.required],
      accountType: ['SAVINGS', Validators.required],
      accountNumber: ['', [Validators.required, Validators.pattern(/^[\d\s-]{6,20}$/)]]
    });
    this.idForm = this.fb.group({ idNumber: ['', [Validators.required, Validators.pattern(/^\d{13}$/)]] });
    this.withdrawForm = this.fb.group({ amount: [null, [Validators.required, Validators.min(20)]] });
  }

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntil(this.destroy$)).subscribe(p => {
      const tab = p.get('tab') as WalletTab;
      if (tab && TABS.includes(tab)) this.setTab(tab);
    });

    this.userService.user$.pipe(
      filter(u => !!u?.id),
      switchMap(u => this.stokvelService.getUserStokvels(u!.id!).pipe(catchError(() => of([])))),
      takeUntil(this.destroy$)
    ).subscribe(list => this.stokvels = list);

    // Prefill the monthly contribution, and quote amount + fee as the member types.
    this.contributeForm.get('stokvelId')!.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(id => {
      const s = this.stokvels.find(x => x.id === id);
      if (s?.monthlyContribution && !this.contributeForm.get('amount')!.value) {
        this.contributeForm.get('amount')!.setValue(s.monthlyContribution);
      }
    });
    this.contributeForm.valueChanges.pipe(
      debounceTime(350),
      switchMap(({ stokvelId, amount }) => {
        this.contributionRequestId = WalletService.newRequestId(); // a different contribution now
        this.quoteError = null;
        if (!stokvelId || !(amount > 0)) return of(null);
        return this.wallet.quoteContribution(stokvelId, amount).pipe(
          catchError(e => { this.quoteError = msg(e); return of(null); }));
      }),
      takeUntil(this.destroy$)
    ).subscribe(q => this.quote = q);

    this.wallet.changed$.pipe(takeUntil(this.destroy$)).subscribe(() => this.refresh());
    this.refresh();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.bankPoll?.unsubscribe();
  }

  setTab(tab: WalletTab): void {
    this.activeTab = tab;
    if (tab === 'history') this.loadHistory(0);
    if (tab === 'withdraw') this.loadWithdrawals();
  }

  refresh(): void {
    forkJoin({
      summary: this.wallet.summary(),
      recent: this.wallet.statement(0, 5).pipe(catchError(() => of(null))),
      checkouts: this.wallet.recentCheckouts(10).pipe(catchError(() => of([] as Checkout[])))
    }).pipe(finalize(() => this.loading = false)).subscribe({
      next: ({ summary, recent, checkouts }) => {
        this.summary = summary;
        this.recent = recent?.content ?? [];
        this.openPayments = checkouts.filter(c => c.status === 'AWAITING_PAYMENT');
        this.topUpForm.get('amount')!.setValidators([Validators.required,
          Validators.min(summary.limits.topUpMinimum), Validators.max(summary.limits.topUpMaximum)]);
        this.withdrawForm.get('amount')!.setValidators([Validators.required,
          Validators.min(summary.limits.withdrawalMinimum), Validators.max(summary.balance)]);
        this.topUpForm.get('amount')!.updateValueAndValidity({ emitEvent: false });
        this.withdrawForm.get('amount')!.updateValueAndValidity({ emitEvent: false });
        if (this.activeTab === 'history') this.loadHistory(this.history?.page ?? 0);
        if (this.activeTab === 'withdraw') this.loadWithdrawals();
      },
      error: e => this.snack.open(msg(e, 'Could not load your wallet.'), 'Close', { duration: 5000 })
    });
  }

  // ── Top up ───────────────────────────────────────────────────────────────

  topUp(): void {
    if (this.topUpForm.invalid) return;
    this.run('topUp', this.wallet.topUp(Number(this.topUpForm.value.amount)), checkout => {
      this.topUpForm.reset();
      this.openCheckout(checkout, 'Top up your wallet');
    });
  }

  resume(c: Checkout): void {
    this.openCheckout(c, purposeTitle(c));
  }

  cancelPayment(c: Checkout): void {
    this.run('cancel-' + c.paymentRef, this.wallet.cancelCheckout(c.paymentRef), result => {
      this.snack.open(result.message || 'Payment cancelled.', 'Close', { duration: 4000 });
      this.refresh();
    });
  }

  // ── Contribute ───────────────────────────────────────────────────────────

  contributeFromWallet(): void {
    const { stokvelId, amount } = this.contributeForm.value;
    const quote = this.quote;
    if (!quote?.coveredByWallet) return;
    this.run('contribute', this.wallet.contributeFromWallet(stokvelId, Number(amount), this.contributionRequestId), () => {
      this.snack.open(`R${fmt(quote.amount)} contributed to ${quote.stokvelName}.`, 'Close', { duration: 5000 });
      this.contributeForm.reset();
      this.quote = null;
      this.refresh();
    });
  }

  contributeByCard(): void {
    const { stokvelId, amount } = this.contributeForm.value;
    if (this.contributeForm.invalid) return;
    this.run('contributeCard', this.wallet.payContribution(stokvelId, Number(amount)), checkout => {
      const name = this.stokvels.find(s => s.id === stokvelId)?.name ?? 'your stokvel';
      this.openCheckout(checkout, `Contribute to ${name}`, () => {
        this.contributeForm.reset();
        this.quote = null;
      });
    });
  }

  // ── Withdraw ─────────────────────────────────────────────────────────────

  get bankAccount() {
    return this.summary?.withdrawals.bankAccount ?? null;
  }

  has(blocker: WithdrawalBlocker): boolean {
    return !!this.summary?.withdrawals.blockers.includes(blocker);
  }

  /** Identity and bank account are in order (the amount is the form's to check). */
  get canWithdraw(): boolean {
    return !!this.summary && this.summary.withdrawals.blockers.every(b => b === 'BALANCE_BELOW_MINIMUM');
  }

  loadWithdrawals(): void {
    this.wallet.withdrawals(10).pipe(catchError(() => of([]))).subscribe(list => this.withdrawalList = list);
    const account = this.bankAccount;
    if (account && account.verificationRequired && account.verification !== 'VERIFIED') {
      this.wallet.bankVerification().pipe(catchError(() => of(null))).subscribe(v => this.bankCheck = v);
    } else {
      this.bankCheck = null;
    }
  }

  editBank(): void {
    const a = this.bankAccount;
    this.bankForm.reset({
      accountHolder: a?.accountHolder ?? '', bankName: a?.bankName ?? '',
      accountType: a?.accountType ?? 'SAVINGS', accountNumber: ''
    });
    this.editingBank = true;
  }

  saveBank(): void {
    if (this.bankForm.invalid) return;
    const v = this.bankForm.value;
    const bank = this.banks.find(b => b.name === v.bankName)!;
    this.run('bank', this.wallet.saveBankAccount({
      accountHolder: v.accountHolder.trim(), bankName: bank.name, branchCode: bank.branchCode,
      accountType: v.accountType, accountNumber: String(v.accountNumber).replace(/[\s-]/g, '')
    }), saved => {
      this.editingBank = false;
      this.snack.open(saved.verificationRequired && saved.verification !== 'VERIFIED'
        ? 'Bank account saved. Next, your bank confirms it is yours.' : 'Bank account saved.', 'Close', { duration: 5000 });
      this.refresh();
    });
  }

  /** Starts (or resumes) the bank's check; while it awaits payment, open Stitch and follow it. */
  startBankCheck(): void {
    this.run('bankCheck', this.wallet.startBankVerification(), v => {
      this.bankCheck = v;
      if (v.orderStatus === 'AWAITING_PAYMENT' && v.paymentUrl) {
        this.wallet.openPaymentPage(v.paymentUrl);
        this.followBankCheckPayment();
      }
    });
  }

  payBankCheck(): void {
    if (!this.bankCheck?.paymentUrl) return;
    this.wallet.openPaymentPage(this.bankCheck.paymentUrl);
    this.followBankCheckPayment();
  }

  checkBankCheckPayment(): void {
    this.run('bankCheckStatus', this.wallet.bankVerification(), v => this.bankCheck = v);
  }

  submitBankCheck(): void {
    const orderId = this.bankCheck?.orderId;
    if (this.idForm.invalid || !orderId) return;
    this.run('bankSubmit', this.wallet.submitBankVerification(orderId, this.idForm.value.idNumber), v => {
      this.bankCheck = v;
      if (v.message) this.snack.open(v.message, 'Close', { duration: 6000 });
      if (v.verification === 'VERIFIED') this.idForm.reset();
      this.refresh();
    });
  }

  withdraw(): void {
    if (this.withdrawForm.invalid) return;
    this.run('withdraw', this.wallet.withdraw(Number(this.withdrawForm.value.amount)), w => {
      this.snack.open(w.status === 'FAILED'
        ? `The withdrawal failed (${w.failureReason}); the money is back in your wallet.`
        : `R${fmt(w.amount)} is on its way to ${w.destination}.`, 'Close', { duration: 6000 });
      this.withdrawForm.reset();
      this.refresh();
    });
  }

  private followBankCheckPayment(): void {
    this.bankPoll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.bankPoll = timer(4000, 4000).pipe(
      switchMap(() => this.wallet.bankVerification().pipe(catchError(() => of(null)))),
      filter((v): v is BankVerification => !!v),
      takeWhile(v => v.orderStatus === 'AWAITING_PAYMENT' && Date.now() < until, true),
      takeUntil(this.destroy$)
    ).subscribe(v => this.bankCheck = v);
  }

  // ── History ──────────────────────────────────────────────────────────────

  loadHistory(page: number, size = this.history?.size ?? 20): void {
    this.wallet.statement(page, size).pipe(catchError(() => of(null))).subscribe(p => this.history = p);
  }

  onPage(e: PageEvent): void {
    this.loadHistory(e.pageIndex, e.pageSize);
  }

  // ── Display helpers ──────────────────────────────────────────────────────

  isCredit(e: LedgerEntry): boolean {
    return e.type === 'CREDIT' || e.type === 'DEBIT_REVERSAL';
  }

  withdrawalStatusLabel(w: Withdrawal): string {
    return { PENDING: 'Sending', SUBMITTED: 'On its way', PAID: 'Paid', FAILED: 'Failed, refunded' }[w.status];
  }

  verificationLabel(v: string | undefined): string {
    return ({
      UNVERIFIED: 'Not verified', PENDING: 'Verification in progress', VERIFIED: 'Verified',
      REVIEW: 'Being reviewed', FAILED: 'Not confirmed by the bank'
    } as Record<string, string>)[v ?? ''] ?? '';
  }

  // ── Plumbing ─────────────────────────────────────────────────────────────

  private openCheckout(checkout: Checkout, title: string, onPaid?: () => void): void {
    this.dialog.open<CheckoutDialogComponent, CheckoutDialogData, Checkout>(CheckoutDialogComponent, {
      data: { checkout, title }, width: '480px', maxWidth: '95vw'
    }).afterClosed().subscribe(result => {
      if (result && (result.status === 'COMPLETED' || result.status === 'PAID')) onPaid?.();
      this.refresh();
    });
  }

  private run<T>(key: string, call: Observable<T>, next: (value: T) => void): void {
    if (this.busy[key]) return;
    this.busy[key] = true;
    call.pipe(finalize(() => this.busy[key] = false)).subscribe({
      next,
      error: e => this.snack.open(msg(e), 'Close', { duration: 6000 })
    });
  }
}

function msg(e: any, fallback = 'Something went wrong. Please try again.'): string {
  return e?.error?.message || fallback;
}

function fmt(n: number): string {
  return Number(n).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function purposeTitle(c: Checkout): string {
  return c.purpose === 'WALLET_TOP_UP' ? 'Top up your wallet'
    : c.purpose === 'CONTRIBUTION' ? 'Pay your contribution' : 'Pay for your plan';
}
