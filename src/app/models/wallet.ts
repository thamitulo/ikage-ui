// Money in iKage: the wallet, payments through Stitch (checkouts), and payouts to the member's bank.
// Mirrors the backend's /api/wallet, /api/payments/checkouts and /api/payouts (ikage docs/PAYMENTS.md).

export type CheckoutPurpose = 'WALLET_TOP_UP' | 'CONTRIBUTION' | 'SUBSCRIPTION';

/**
 * AWAITING_PAYMENT: the member still has to pay at paymentUrl. COMPLETED: paid and done. PAID: the money
 * is in the wallet but couldn't be used for its purpose (see message). CANCELLED / EXPIRED: not paid.
 */
export type CheckoutStatus = 'AWAITING_PAYMENT' | 'PAID' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED';

export interface Checkout {
  paymentRef: string;
  purpose: CheckoutPurpose;
  status: CheckoutStatus;
  stokvelId?: number | null;
  tier?: string | null;
  amount: number;
  fee: number;
  total: number;
  /** Set while AWAITING_PAYMENT: Stitch's payment page. */
  paymentUrl?: string | null;
  message?: string | null;
  createdAt: string;
  paidAt?: string | null;
  expiresAt?: string | null;
}

export type WithdrawalBlocker =
  | 'KYC_REQUIRED'
  | 'NO_BANK_ACCOUNT'
  | 'BANK_ACCOUNT_NOT_VERIFIED'
  | 'BANK_ACCOUNT_COOLING_OFF'
  | 'BALANCE_BELOW_MINIMUM';

export interface WalletSummary {
  /** What the wallet holds now: can be contributed or withdrawn. */
  balance: number;
  /** Taken from the wallet, on its way to the member's bank account. */
  withdrawalsInProgress: number;
  /** Payments started and not paid yet (not in the balance). */
  awaitingPayment: number;
  openPayments: number;
  referralCredit: number;
  plan: { tier: string; name: string; feeRatePercent: number; feeCap: number | null };
  limits: { topUpMinimum: number; topUpMaximum: number; withdrawalMinimum: number };
  withdrawals: {
    ready: boolean;
    blockers: WithdrawalBlocker[];
    kycStatus: 'NOT_STARTED' | 'PENDING' | 'VERIFIED' | 'REJECTED';
    bankAccount: BankAccount | null;
  };
}

export interface ContributionQuote {
  stokvelId: number;
  stokvelName: string;
  amount: number;
  grossFee: number;
  referralCreditApplied: number;
  fee: number;
  total: number;
  walletBalance: number;
  coveredByWallet: boolean;
  shortfall: number;
}

/** A ledger entry on the wallet. CREDIT adds to the balance, DEBIT takes from it. */
export interface LedgerEntry {
  id: number;
  type: 'CREDIT' | 'DEBIT' | 'CREDIT_REVERSAL' | 'DEBIT_REVERSAL' | 'ADJUSTMENT';
  amount: number;
  currency: string;
  reference: string;
  description: string;
  status: string;
  createdAt: string;
  balanceAfterTransaction?: number | null;
  reasonCode?: string | null;
}

export interface Page<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export type BankVerificationStatus = 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REVIEW' | 'FAILED';

export interface BankAccount {
  accountHolder: string;
  bankName: string;
  branchCode: string;
  accountType: 'CHEQUE' | 'SAVINGS' | 'TRANSMISSION';
  /** The account number is never sent back. */
  last4: string;
  usableFrom: string;
  /** Payouts can go to it now. */
  usable: boolean;
  verification: BankVerificationStatus;
  verifiedAt?: string | null;
  verificationRequired: boolean;
}

export interface BankAccountRequest {
  accountHolder: string;
  bankName: string;
  branchCode: string;
  accountType: string;
  accountNumber: string;
}

/** The bank's check that the payout account is open and in the member's ID number (VerifyNow, paid). */
export interface BankVerification {
  verification: BankVerificationStatus;
  orderId?: string | null;
  /** AWAITING_PAYMENT (pay at paymentUrl), PAID (send the ID number), REVIEW, VERIFIED, FAILED, CANCELLED. */
  orderStatus?: string | null;
  paymentUrl?: string | null;
  price: number;
  attemptsLeft: number;
  result?: string | null;
  message?: string | null;
}

export type WithdrawalStatus = 'PENDING' | 'SUBMITTED' | 'PAID' | 'FAILED';

export interface Withdrawal {
  id: string;
  amount: number;
  status: WithdrawalStatus;
  source: 'MANUAL' | 'ROTATION';
  destination: string;
  failureReason?: string | null;
  createdAt: string;
  completedAt?: string | null;
}

/** Banks Stitch pays into, with their universal branch codes. */
export const PAYOUT_BANKS: { name: string; branchCode: string }[] = [
  { name: 'Absa', branchCode: '632005' },
  { name: 'African Bank', branchCode: '430000' },
  { name: 'Bank Zero', branchCode: '888000' },
  { name: 'Capitec', branchCode: '470010' },
  { name: 'Capitec Business', branchCode: '450105' },
  { name: 'Discovery Bank', branchCode: '679000' },
  { name: 'First National Bank (FNB)', branchCode: '250655' },
  { name: 'Investec', branchCode: '580105' },
  { name: 'Nedbank', branchCode: '198765' },
  { name: 'Sasfin', branchCode: '683000' },
  { name: 'Standard Bank', branchCode: '051001' },
  { name: 'TymeBank', branchCode: '678910' }
];

// ── Debit orders (DebiCheck, through Stitch) ──────────────────────────────

/** PENDING: approve it in your banking app (approvalUrl). Only GRANTED is collected. */
export type DebitOrderStatus = 'NEW' | 'PENDING' | 'PROCESSING' | 'GRANTED' | 'PAUSED' | 'FAILED' | 'CANCELLED'
  | 'EXPIRED' | 'REVOKED';

export interface DebitOrderCollection {
  collectionDate: string;
  amount: number;
  status: 'SUBMITTED' | 'TRACKING' | 'PENDING' | 'SUCCESS' | 'FAILED' | 'DISPUTED';
  reason?: string | null;
  contributed: boolean;
}

export interface DebitOrder {
  id: number;
  stokvelId: number;
  stokvelName: string;
  contribution: number;
  /** What is collected each month: the contribution and the platform fee. */
  instalment: number;
  collectionDay: number;
  firstCollectionDate: string;
  nextCollectionDate?: string | null;
  status: DebitOrderStatus;
  statusReason?: string | null;
  approvalUrl?: string | null;
  bankAccount: string;
  contractReference: string;
  createdAt: string;
  collections: DebitOrderCollection[];
}

export type DebitOrderBlocker = 'NOT_A_MEMBER' | 'ALREADY_SET_UP' | 'KYC_REQUIRED' | 'NO_BANK_ACCOUNT'
  | 'BANK_ACCOUNT_NOT_VERIFIED';

export interface DebitOrderQuote {
  stokvelId: number;
  stokvelName: string;
  contribution: number;
  fee: number;
  instalment: number;
  bankAccount?: string | null;
  blockers: DebitOrderBlocker[];
}

// ── Mobile number ─────────────────────────────────────────────────────────

export interface PhoneStatus {
  number: string | null;
  verified: boolean;
  smsOptIn: boolean;
  verifiedAt?: string | null;
  /** Seconds until another code can be asked for (one a minute, five an hour). */
  resendInSeconds: number;
}

export interface PhoneCodeSent {
  number: string;
  expiresInSeconds: number;
  resendInSeconds: number;
}
