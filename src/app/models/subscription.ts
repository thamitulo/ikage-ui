// Subscription tier models

export type TierCode = 'FREE' | 'PRO' | 'BUSINESS';

export interface SubscriptionTierInfo {
  code: TierCode;
  name: string;
  feeRatePercent: number;
  maxFeePerTransaction: number | null; // null = no cap
  monthlyAmountZar: number;
  maxStokvels: number;           // -1 = unlimited
  maxMembersPerStokvel: number;  // -1 = unlimited
  features: string[];
  current: boolean;
}

export interface UserSubscriptionDto {
  id?: number;
  userAuth0Id?: string;
  tier: TierCode;
  tierDisplayName: string;
  status: string;
  activeFrom: string;
  activeUntil: string | null;
  monthlyAmountPaid: number;
  referralCreditBalance: number;
  feeRatePercent: number;
  maxFeePerTransaction: number | null;
  maxStokvels: number;
  maxMembersPerStokvel: number;
  availableTiers: SubscriptionTierInfo[];
  /** Set when a paid plan was chosen: the plan starts once this checkout is paid. */
  paymentRef?: string | null;
  paymentUrl?: string | null;
}

export interface UpgradeRequest {
  tier: TierCode;
}

