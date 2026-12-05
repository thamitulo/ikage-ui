import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Checkout } from '../../models/wallet';

export interface TransactionRequest {
  stokvelId: number;
  amount: number;
  reference?: string;
  description?: string;
  currency?: string;
}

export interface Transaction {
  id: number;
  userId: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  currency: string;
  reference: string;
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED';
  createdAt: string;
  processedAt?: string;
  balanceAfterTransaction?: number;
  reasonCode?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private readonly apiUrl = `${environment.apiUrl}transactions`;

  constructor(private http: HttpClient) {}

  /**
   * Contribute to a stokvel from the wallet (amount + platform fee must be in it). Payouts are made by the
   * rotation, never requested by members.
   */
  contribute(request: TransactionRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/contribute`, request);
  }

  /**
   * Get recent transactions for current user
   */
  getRecentTransactions(limit: number = 10): Observable<Transaction[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<Transaction[]>(`${this.apiUrl}/recent`, { params });
  }

  /**
   * Get account balance for current user
   */
  getBalance(): Observable<{ balance: number }> {
    return this.http.get<{ balance: number }>(`${this.apiUrl}/balance`);
  }

  /**
   * Get all transactions for a specific stokvel
   */
  getStokvelTransactions(stokvelId: number): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/stokvels/${stokvelId}`);
  }

  /** What a stokvel's pool holds now (members only). */
  getPoolBalance(stokvelId: number): Observable<{ balance: number }> {
    return this.http.get<{ balance: number }>(`${this.apiUrl}/stokvels/${stokvelId}/pool`);
  }

  /**
   * Starts a wallet top-up through Stitch: nothing is credited until it is paid at the checkout's
   * paymentUrl. Prefer WalletService.topUp.
   */
  depositToWallet(amount: number): Observable<Checkout> {
    return this.http.post<Checkout>(`${this.apiUrl}/wallet/deposit`, { amount, currency: 'ZAR' });
  }

  /**
   * Transfer funds from wallet to a stokvel
   */
  transferToStokvel(request: TransactionRequest): Observable<Transaction> {
    return this.http.post<Transaction>(`${this.apiUrl}/wallet/transfer`, request);
  }
}

