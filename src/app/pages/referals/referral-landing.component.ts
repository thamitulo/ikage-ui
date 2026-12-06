import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { take } from 'rxjs/operators';
import { MaterialModule } from '../../material.module';
import { ReferralClaim, ReferralLinkService } from '../../services/referrals/referral-link.service';

type State = 'checking' | 'invalid' | 'invited' | 'claiming' | 'claimed' | 'refused' | 'error';

/**
 * Where a referral link lands (/signup?ref=CODE). A visitor without an account keeps the code in this
 * browser and signs up with Auth0; it's claimed when they come back signed in (UserService). Someone
 * already signed in claims it here.
 */
@Component({
  selector: 'app-referral-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, MaterialModule],
  templateUrl: './referral-landing.component.html',
  styleUrls: ['./referral-landing.component.scss']
})
export class ReferralLandingComponent implements OnInit {
  state: State = 'checking';
  code = '';
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private referralLinks: ReferralLinkService
  ) {}

  ngOnInit(): void {
    this.code = (this.route.snapshot.queryParamMap.get('ref') || '').trim().toUpperCase();
    if (!this.code) {
      this.state = 'invalid';
      return;
    }
    this.referralLinks.check(this.code).subscribe(valid => {
      if (!valid) {
        this.state = 'invalid';
        return;
      }
      this.referralLinks.remember(this.code);
      this.auth.isAuthenticated$.pipe(take(1)).subscribe(signedIn => {
        if (signedIn) {
          this.claimNow();
        } else {
          this.state = 'invited';
        }
      });
    });
  }

  signUp(): void {
    this.auth.loginWithRedirect({
      authorizationParams: { screen_hint: 'signup' },
      appState: { target: '/dashboard' }
    });
  }

  logIn(): void {
    this.auth.loginWithRedirect({ appState: { target: '/dashboard' } });
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  private claimNow(): void {
    this.state = 'claiming';
    this.referralLinks.claim(this.code).subscribe({
      next: (claim: ReferralClaim) => {
        this.message = claim.message;
        this.state = claim.outcome === 'CLAIMED' ? 'claimed' : 'refused';
      },
      error: () => {
        this.message = 'We could not record your referral just now. It will be tried again the next time you sign in.';
        this.state = 'error';
      }
    });
  }
}
