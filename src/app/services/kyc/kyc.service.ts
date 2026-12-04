import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export type KycStatus = 'NOT_STARTED' | 'PENDING' | 'VERIFIED' | 'REJECTED';

/**
 * The member's identity verification (VerifyNow: SA ID number + selfie, paid by the member through Stitch).
 * While kycStatus is PENDING, orderStatus says what's next: AWAITING_PAYMENT (pay at paymentUrl), PAID (send
 * the ID number and a selfie) or REVIEW (iKage is checking).
 */
export interface KycStatusResponse {
  kycStatus: KycStatus;
  orderId?: string | null;
  orderStatus?: 'AWAITING_PAYMENT' | 'PAID' | 'VERIFIED' | 'FAILED' | 'REVIEW' | 'CANCELLED' | null;
  paymentUrl?: string | null;
  priceCents?: number;
  attemptsLeft?: number;
  /** The last attempt: VERIFIED, FAILED, REVIEW, RETRY (try again, e.g. a clearer selfie) or UNAVAILABLE. */
  result?: string | null;
  message?: string | null;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
}

@Injectable({ providedIn: 'root' })
export class KycService {
  private readonly _status$ = new BehaviorSubject<KycStatusResponse | null>(null);
  readonly status$: Observable<KycStatusResponse | null> = this._status$.asObservable();

  constructor(private http: HttpClient) {}

  /** Load KYC status from the backend and cache in the subject. */
  loadStatus(): Observable<KycStatusResponse> {
    return this.http.get<KycStatusResponse>(`${environment.apiUrl}kyc/status`).pipe(
      tap(res => this._status$.next(res)),
      catchError(() => {
        const fallback: KycStatusResponse = { kycStatus: 'NOT_STARTED' };
        this._status$.next(fallback);
        return of(fallback);
      })
    );
  }

  /** Returns true synchronously if the cached status is VERIFIED. */
  get isVerified(): boolean {
    return this._status$.value?.kycStatus === 'VERIFIED';
  }

  /** Observable that emits true only when KYC is VERIFIED. */
  isVerified$(): Observable<boolean> {
    return this.status$.pipe(map(s => s?.kycStatus === 'VERIFIED'));
  }

  /** Starts (or resumes) a verification: pay at paymentUrl while orderStatus is AWAITING_PAYMENT. */
  start(): Observable<KycStatusResponse> {
    return this.http.post<KycStatusResponse>(`${environment.apiUrl}kyc/identity`, {}).pipe(
      tap(res => this._status$.next(res))
    );
  }

  /** Sends the ID number and a selfie for a paid verification. The selfie isn't stored. */
  submit(orderId: string, idNumber: string, selfie: File): Observable<KycStatusResponse> {
    const form = new FormData();
    form.append('idNumber', idNumber);
    form.append('selfie', selfie, selfie.name || 'selfie.jpg');
    return this.http.post<KycStatusResponse>(`${environment.apiUrl}kyc/identity/${encodeURIComponent(orderId)}`, form).pipe(
      tap(res => this._status$.next(res))
    );
  }
}

