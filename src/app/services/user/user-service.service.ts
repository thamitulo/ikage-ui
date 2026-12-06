import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, filter, take, switchMap, catchError } from 'rxjs/operators';
import { AuthService } from '@auth0/auth0-angular';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PhoneStatus } from '../../models/wallet';
import { ReferralLinkService } from '../referrals/referral-link.service';

export interface AppUser {
  id?: string;
  name?: string;
  email?: string;
  picture?: string;
  phoneNumber?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private _userSubject = new BehaviorSubject<AppUser | null>(null);
  user$: Observable<AppUser | null> = this._userSubject.asObservable();

  userName$: Observable<string | null> = this.user$.pipe(
    map(user => user?.name || user?.email || null)
  );

  constructor(private auth: AuthService, private http: HttpClient, private referralLinks: ReferralLinkService) {
    // Subscribe to Auth0 user$ and update local BehaviorSubject.
    // Merge with backend profile to get phone_number.
    this.auth.user$.pipe(
      tap(auth0User => {
        if (auth0User) {
          const appUser: AppUser = {
            id: auth0User.sub,
            name: auth0User.name,
            email: auth0User.email,
            picture: auth0User.picture,
            phoneNumber: (auth0User as any)['phone_number'] ?? undefined
          };
          this._userSubject.next(appUser);
          // The mobile number iKage holds (verified by SMS, see PhoneSettingsComponent) wins over Auth0's.
          this.http.get<PhoneStatus>(`${environment.apiUrl}profile/phone`)
            .pipe(catchError(() => of(null)))
            .subscribe(phone => {
              if (phone?.number) {
                this._userSubject.next({ ...this._userSubject.value, phoneNumber: phone.number });
              }
            });
        } else {
          this._userSubject.next(null);
        }
      })
    ).subscribe();

    // Once authenticated: first a referral link the member came in on (it's only for people not yet in a
    // stokvel, which claiming invitations can change), then any pending email-based stokvel invitations.
    this.auth.isAuthenticated$.pipe(
      filter(isAuth => isAuth),
      take(1),
      switchMap(() => this.referralLinks.claimPending()),
      tap(claim => {
        if (claim) console.info('Referral link:', claim.outcome);
      }),
      switchMap(() =>
        this.http.post(`${environment.apiUrl}stokvel-members/claim-invitations`, {})
          .pipe(catchError(() => of(null)))
      )
    ).subscribe(result => {
      if (result && (result as any).claimed > 0) {
        console.info('Claimed', (result as any).claimed, 'pending stokvel invitation(s)');
      }
    });
  }

  setUser(user: AppUser | null) {
    this._userSubject.next(user);
  }

  /** Update the cached phone number after it is confirmed. */
  updateCachedPhone(phoneNumber: string | undefined): void {
    const current = this._userSubject.value;
    if (current) this._userSubject.next({ ...current, phoneNumber });
  }
}
