import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '@auth0/auth0-angular';
import { MaterialModule } from '../../material.module';
import { SubscriptionService } from '../../services/subscription/subscription.service';
import { UserSubscriptionDto, SubscriptionTierInfo, TierCode } from '../../models/subscription';
import { Checkout } from '../../models/wallet';
import { WalletService } from '../../services/wallet/wallet.service';
import { CheckoutDialogComponent, CheckoutDialogData } from '../../components/checkout-dialog/checkout-dialog.component';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, RouterModule, MaterialModule],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss']
})
export class PricingComponent implements OnInit {
  isAuthenticated = false;
  isLoading = false;
  upgradeLoading: TierCode | null = null;
  subscription: UserSubscriptionDto | null = null;
  tiers: SubscriptionTierInfo[] = [];

  // Static fallback when user is not logged in
  readonly staticTiers: SubscriptionTierInfo[] = [
    {
      code: 'FREE',
      name: 'Free',
      feeRatePercent: 3,
      maxFeePerTransaction: 15,
      monthlyAmountZar: 0,
      maxStokvels: 1,
      maxMembersPerStokvel: 10,
      features: [
        '1 stokvel',
        'Up to 10 members',
        '3% transaction fee (max R15)',
        'Basic notifications',
        'Join request management'
      ],
      current: false
    },
    {
      code: 'PRO',
      name: 'Pro',
      feeRatePercent: 1.5,
      maxFeePerTransaction: null,
      monthlyAmountZar: 99,
      maxStokvels: -1,
      maxMembersPerStokvel: -1,
      features: [
        'Unlimited stokvels',
        'Unlimited members',
        '1.5% transaction fee',
        'Priority email support',
        'Advanced analytics',
        'Rotation queue management',
        'Referral programme'
      ],
      current: false
    },
    {
      code: 'BUSINESS',
      name: 'Business',
      feeRatePercent: 1,
      maxFeePerTransaction: null,
      monthlyAmountZar: 299,
      maxStokvels: -1,
      maxMembersPerStokvel: -1,
      features: [
        'Everything in Pro',
        '1% transaction fee',
        'Dedicated account manager',
        'White-label options',
        'API access',
        'Custom payout schedules',
        'FSCA compliance reports'
      ],
      current: false
    }
  ];

  constructor(
    private authService: AuthService,
    private subscriptionService: SubscriptionService,
    private snackBar: MatSnackBar,
    private router: Router,
    private wallet: WalletService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe(auth => {
      this.isAuthenticated = auth;
      if (auth) {
        this.loadSubscription();
      } else {
        this.tiers = this.staticTiers;
      }
    });
  }

  loadSubscription(): void {
    this.isLoading = true;
    this.subscriptionService.load().subscribe({
      next: sub => {
        this.subscription = sub;
        this.tiers = sub.availableTiers ?? this.staticTiers;
        this.isLoading = false;
      },
      error: () => {
        this.tiers = this.staticTiers;
        this.isLoading = false;
      }
    });
  }

  selectTier(tier: SubscriptionTierInfo): void {
    if (!this.isAuthenticated) {
      this.snackBar.open('Please log in to manage your subscription', 'Login', { duration: 4000 })
        .onAction().subscribe(() => this.authService.loginWithRedirect({ appState: { target: '/pricing' } }));
      return;
    }

    if (tier.current) return;

    this.upgradeLoading = tier.code;
    this.subscriptionService.changeTier(tier.code).subscribe({
      next: sub => {
        this.upgradeLoading = null;
        if (sub.paymentRef) {
          // A paid plan starts once it's paid: show the checkout, then reload the subscription.
          this.payForPlan(sub.paymentRef, tier.name);
          return;
        }
        this.subscription = sub;
        this.tiers = sub.availableTiers ?? this.tiers;
        this.snackBar.open(`Switched to ${tier.name} plan ✓`, 'OK', { duration: 3000 });
      },
      error: e => {
        this.upgradeLoading = null;
        this.snackBar.open(e?.error?.message || 'Failed to change plan. Please try again.', 'Close', { duration: 4000 });
      }
    });
  }

  private payForPlan(paymentRef: string, planName: string): void {
    this.wallet.checkout(paymentRef).subscribe({
      next: checkout => this.dialog.open<CheckoutDialogComponent, CheckoutDialogData, Checkout>(CheckoutDialogComponent, {
        data: { checkout, title: `${planName} plan` }, width: '480px', maxWidth: '95vw'
      }).afterClosed().subscribe(() => this.subscriptionService.load().subscribe(sub => {
        this.subscription = sub;
        this.tiers = sub.availableTiers ?? this.tiers;
      })),
      error: () => this.snackBar.open('Could not open the payment. Please try again.', 'Close', { duration: 4000 })
    });
  }

  get currentTier(): string {
    return this.subscription?.tierDisplayName ?? 'Free';
  }

  get creditBalance(): number {
    return this.subscription?.referralCreditBalance ?? 0;
  }

  feeLabel(tier: SubscriptionTierInfo): string {
    const cap = tier.maxFeePerTransaction != null ? ` (max R${tier.maxFeePerTransaction})` : '';
    return `${tier.feeRatePercent}% per transaction${cap}`;
  }

  memberLabel(n: number): string {
    return n === -1 ? 'Unlimited' : n.toString();
  }

  stokvelLabel(n: number): string {
    return n === -1 ? 'Unlimited' : n.toString();
  }
}

