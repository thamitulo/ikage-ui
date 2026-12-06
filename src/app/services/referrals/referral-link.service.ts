import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export type ReferralClaimOutcome = 'CLAIMED' | 'INVALID_CODE' | 'OWN_CODE' | 'ALREADY_REFERRED' | 'NOT_NEW';

export interface ReferralClaim {
  outcome: ReferralClaimOutcome;
  message: string;
}

const STORAGE_KEY = 'ikage.referral';
/** A code kept from a link is claimed at the next sign-in, if that's within this long. */
const KEEP_FOR_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Referral links (/signup?ref=CODE): the link to share, and carrying the code through sign-up. The code is
 * kept in this browser until the member signs in, then claimed once (UserService calls claimPending).
 */
@Injectable({ providedIn: 'root' })
export class ReferralLinkService {

  constructor(private http: HttpClient) {}

  linkFor(code: string): string {
    return `${environment.appUrl}/signup?ref=${encodeURIComponent(code)}`;
  }

  /** Whether a code exists. Needs no sign-in. */
  check(code: string): Observable<boolean> {
    return this.http.get<{ valid: boolean }>(`${environment.apiUrl}public/referrals/${encodeURIComponent(code)}`)
      .pipe(map(r => !!r?.valid), catchError(() => of(false)));
  }

  remember(code: string): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ code, at: Date.now() }));
    } catch { /* storage off: the code is claimed on this visit if they're signed in, otherwise lost */ }
  }

  pending(): string | null {
    try {
      const kept = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (kept?.code && Date.now() - kept.at < KEEP_FOR_MS) return kept.code;
      localStorage.removeItem(STORAGE_KEY);
    } catch { /* nothing kept */ }
    return null;
  }

  /** Claims a code for the signed-in member. A definite answer (claimed or refused) forgets the kept code. */
  claim(code: string): Observable<ReferralClaim> {
    return this.http.post<ReferralClaim>(`${environment.apiUrl}referrals/claim`, { code }).pipe(
      tap(() => this.forget()),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 409 && err.error?.outcome) {
          this.forget();
          return of(err.error as ReferralClaim);
        }
        throw err;
      })
    );
  }

  /** After sign-in: claims the kept code, if any. Errors are left for the next sign-in. */
  claimPending(): Observable<ReferralClaim | null> {
    const code = this.pending();
    return code ? this.claim(code).pipe(catchError(() => of(null))) : of(null);
  }

  private forget(): void {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* nothing to forget */ }
  }
}
