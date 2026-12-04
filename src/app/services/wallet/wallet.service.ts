import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, Subject, timer } from 'rxjs';
import { switchMap, takeWhile } from 'rxjs/operators';
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { environment } from '../../environments/environment';
import {
  BankAccount, BankAccountRequest, BankVerification, Checkout, ContributionQuote, DebitOrder, DebitOrderQuote,
  LedgerEntry, Page, PhoneCodeSent, PhoneStatus, WalletSummary, Withdrawal
} from '../../models/wallet';

/**
 * The member's money: wallet, payments through Stitch (checkouts), bank account and withdrawals.
 * Nothing here credits money: a top-up or a contribution by card/EFT starts a Stitch checkout, and the
 * backend credits the wallet once Stitch reports it paid.
 */
@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly api = environment.apiUrl;

  /** Emits after money moved, so balances shown elsewhere can reload. */
  readonly changed$ = new Subject<void>();

  constructor(private http: HttpClient) {}

  // ── Wallet ───────────────────────────────────────────────────────────────

  summary(): Observable<WalletSummary> {
    return this.http.get<WalletSummary>(`${this.api}wallet`);
  }

  statement(page = 0, size = 20): Observable<Page<LedgerEntry>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<LedgerEntry>>(`${this.api}wallet/statement`, { params });
  }

  /** Starts a top-up: send the member to the checkout's paymentUrl. */
  topUp(amount: number): Observable<Checkout> {
    return this.http.post<Checkout>(`${this.api}wallet/top-ups`, { amount });
  }

  quoteContribution(stokvelId: number, amount: number): Observable<ContributionQuote> {
    const params = new HttpParams().set('stokvelId', stokvelId).set('amount', amount);
    return this.http.get<ContributionQuote>(`${this.api}wallet/contributions/quote`, { params });
  }

  /** Pays a contribution (+ fee) from the wallet. Reuse requestId when retrying the same contribution. */
  contributeFromWallet(stokvelId: number, amount: number, requestId: string): Observable<LedgerEntry> {
    return this.http.post<LedgerEntry>(`${this.api}wallet/contributions`, { stokvelId, amount, requestId });
  }

  // ── Payments through Stitch (checkouts) ──────────────────────────────────

  /** A contribution paid by card/EFT: the member pays amount + fee at paymentUrl. */
  payContribution(stokvelId: number, amount: number): Observable<Checkout> {
    return this.http.post<Checkout>(`${this.api}payments/checkouts`, { purpose: 'CONTRIBUTION', stokvelId, amount });
  }

  /** The checkout's status; the backend asks Stitch while it still awaits payment. */
  checkout(paymentRef: string): Observable<Checkout> {
    return this.http.get<Checkout>(`${this.api}payments/checkouts/${encodeURIComponent(paymentRef)}`);
  }

  cancelCheckout(paymentRef: string): Observable<Checkout> {
    return this.http.post<Checkout>(`${this.api}payments/checkouts/${encodeURIComponent(paymentRef)}/cancel`, {});
  }

  recentCheckouts(limit = 10): Observable<Checkout[]> {
    return this.http.get<Checkout[]>(`${this.api}payments/checkouts`, { params: new HttpParams().set('limit', limit) });
  }

  /**
   * Asks for the checkout's status every few seconds until it is no longer awaiting payment (emitting
   * each answer, the last one included), for up to 15 minutes.
   */
  follow(paymentRef: string, everyMs = 4000): Observable<Checkout> {
    const until = Date.now() + 15 * 60 * 1000;
    return timer(0, everyMs).pipe(
      switchMap(() => this.checkout(paymentRef)),
      takeWhile(c => c.status === 'AWAITING_PAYMENT' && Date.now() < until, true)
    );
  }

  /** Opens Stitch's payment page: the in-app browser on the phone apps, a new tab on the web. */
  async openPaymentPage(url: string): Promise<void> {
    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url });
      return;
    }
    // Not the 'noopener' feature: with it window.open returns null even when the tab opened.
    const tab = window.open(url, '_blank');
    if (tab) {
      tab.opener = null;
    } else {
      window.location.href = url; // pop-up blocked: go there in this tab
    }
  }

  // ── Bank account and withdrawals ─────────────────────────────────────────

  /** null when the member has no bank account yet (204). */
  bankAccount(): Observable<BankAccount | null> {
    return this.http.get<BankAccount | null>(`${this.api}payouts/account`);
  }

  saveBankAccount(request: BankAccountRequest): Observable<BankAccount> {
    return this.http.put<BankAccount>(`${this.api}payouts/account`, request);
  }

  bankVerification(): Observable<BankVerification> {
    return this.http.get<BankVerification>(`${this.api}payouts/account/verification`);
  }

  startBankVerification(): Observable<BankVerification> {
    return this.http.post<BankVerification>(`${this.api}payouts/account/verification`, {});
  }

  submitBankVerification(orderId: string, idNumber: string): Observable<BankVerification> {
    return this.http.post<BankVerification>(
      `${this.api}payouts/account/verification/${encodeURIComponent(orderId)}`, { idNumber });
  }

  withdraw(amount: number): Observable<Withdrawal> {
    return this.http.post<Withdrawal>(`${this.api}payouts/withdrawals`, { amount });
  }

  withdrawals(limit = 10): Observable<Withdrawal[]> {
    return this.http.get<Withdrawal[]>(`${this.api}payouts/withdrawals`, { params: new HttpParams().set('limit', limit) });
  }

  // ── Debit orders ─────────────────────────────────────────────────────────

  debitOrders(): Observable<DebitOrder[]> {
    return this.http.get<DebitOrder[]>(`${this.api}debit-orders`);
  }

  debitOrderQuote(stokvelId: number): Observable<DebitOrderQuote> {
    return this.http.get<DebitOrderQuote>(`${this.api}debit-orders/quote`, { params: new HttpParams().set('stokvelId', stokvelId) });
  }

  /** The member then approves it in their banking app (approvalUrl). */
  setUpDebitOrder(stokvelId: number, collectionDay: number, idNumber: string): Observable<DebitOrder> {
    return this.http.post<DebitOrder>(`${this.api}debit-orders`, { stokvelId, collectionDay, idNumber });
  }

  refreshDebitOrder(id: number): Observable<DebitOrder> {
    return this.http.post<DebitOrder>(`${this.api}debit-orders/${id}/refresh`, {});
  }

  cancelDebitOrder(id: number): Observable<DebitOrder> {
    return this.http.post<DebitOrder>(`${this.api}debit-orders/${id}/cancel`, {});
  }

  // ── Mobile number (SMS) ──────────────────────────────────────────────────

  phone(): Observable<PhoneStatus> {
    return this.http.get<PhoneStatus>(`${this.api}profile/phone`);
  }

  requestPhoneCode(number: string): Observable<PhoneCodeSent> {
    return this.http.post<PhoneCodeSent>(`${this.api}profile/phone`, { number });
  }

  confirmPhone(code: string): Observable<PhoneStatus> {
    return this.http.post<PhoneStatus>(`${this.api}profile/phone/confirm`, { code });
  }

  setSmsOptIn(smsOptIn: boolean): Observable<PhoneStatus> {
    return this.http.put<PhoneStatus>(`${this.api}profile/phone/sms`, { smsOptIn });
  }

  removePhone(): Observable<void> {
    return this.http.delete<void>(`${this.api}profile/phone`);
  }

  /** A fresh id for one contribution: sent again on a retry so the backend doesn't contribute twice. */
  static newRequestId(): string {
    return (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`)
      .replace(/[^A-Za-z0-9-]/g, '').slice(0, 64);
  }
}
