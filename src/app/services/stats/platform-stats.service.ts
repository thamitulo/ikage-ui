import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';
import { environment } from '../../environments/environment';

/** iKage's real figures, counted by the backend (GET /api/public/stats). Never estimates. */
export interface PlatformStats {
  /** People with an active membership of an active stokvel. */
  members: number;
  /** Active stokvels. */
  stokvels: number;
  /** Rand paid into stokvel pools through iKage. */
  contributed: number;
  /** Rand paid out of the pools to members. */
  paidOut: number;
  asOf: string;
}

/** The money figures show only once at least this much (rand) has been paid into stokvel pools. */
export const MIN_CONTRIBUTED_SHOWN = 500;

@Injectable({ providedIn: 'root' })
export class PlatformStatsService {
  /** Null when the figures can't be loaded: pages then show none rather than made-up ones. */
  readonly stats$: Observable<PlatformStats | null>;
  /** The same figures, but null until at least MIN_CONTRIBUTED_SHOWN has been paid in. */
  readonly figures$: Observable<PlatformStats | null>;

  constructor(http: HttpClient) {
    this.stats$ = http.get<PlatformStats>(`${environment.apiUrl}public/stats`).pipe(
      catchError(() => of(null)),
      shareReplay({ bufferSize: 1, refCount: false })
    );
    this.figures$ = this.stats$.pipe(map(s => s && s.contributed >= MIN_CONTRIBUTED_SHOWN ? s : null));
  }
}
