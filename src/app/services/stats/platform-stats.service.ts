import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';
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

@Injectable({ providedIn: 'root' })
export class PlatformStatsService {
  /** Null when the figures can't be loaded: pages then show none rather than made-up ones. */
  readonly stats$: Observable<PlatformStats | null>;

  constructor(http: HttpClient) {
    this.stats$ = http.get<PlatformStats>(`${environment.apiUrl}public/stats`).pipe(
      catchError(() => of(null)),
      shareReplay({ bufferSize: 1, refCount: false })
    );
  }
}
