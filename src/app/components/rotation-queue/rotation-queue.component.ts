import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';
import { StokvelService } from '../../services/stokvel/stokvel.service';
import { TransactionService } from '../../services/stokvel/transaction.service';
import { RotationQueueDto, RotationSlotDto } from '../../models/stokvel';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../services/user/user-service.service';
import { catchError, switchMap, take } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-rotation-queue',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  templateUrl: './rotation-queue.component.html',
  styleUrls: ['./rotation-queue.component.scss']
})
export class RotationQueueComponent implements OnChanges {
  @Input() stokvelId!: number;
  /** If true, show admin-only controls (pay out / advance / reset). */
  @Input() isAdmin = false;

  queue: RotationQueueDto | null = null;
  myPosition: {
    position: number;
    scheduledPayoutDate: string;
    payoutAmount: number;
    isCurrent: boolean;
    hasReceived: boolean;
    totalSlots: number;
  } | null = null;

  loading = true;
  /** What the pool holds now; null until known (or if it could not be read). */
  poolBalance: number | null = null;
  paying = false;
  advancing = false;
  resetting = false;
  currentUserAuth0Id = '';

  constructor(
    private stokvelService: StokvelService,
    private transactionService: TransactionService,
    private userService: UserService,
    private snack: MatSnackBar
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['stokvelId'] && this.stokvelId) {
      this.load();
    }
  }

  load(): void {
    this.loading = true;
    this.userService.user$.pipe(take(1)).subscribe(u => {
      this.currentUserAuth0Id = u?.id ?? '';
    });

    this.stokvelService.getRotationQueue(this.stokvelId).pipe(
      catchError(() => of(null))
    ).subscribe(q => {
      this.queue = q;
      this.loading = false;
    });

    this.stokvelService.getMyRotationPosition(this.stokvelId).pipe(
      catchError(() => of(null))
    ).subscribe(pos => {
      this.myPosition = pos;
    });

    this.transactionService.getPoolBalance(this.stokvelId).pipe(
      catchError(() => of(null))
    ).subscribe(pool => {
      this.poolBalance = pool ? Number(pool.balance) : null;
    });
  }

  /** Admin: pay the current member out of the pool now and move the rotation on. */
  payCurrent(): void {
    if (!this.stokvelId) return;
    const current = this.queue?.queue?.find(s => s.isCurrent);
    const who = current?.memberName ? ` to ${current.memberName}` : '';
    const amount = this.poolBalance != null ? `R${this.poolBalance.toFixed(2)}` : 'the pool';
    if (!window.confirm(`Pay ${amount}${who} now and advance the rotation?`)) return;
    this.paying = true;
    this.stokvelService.payCurrentRotation(this.stokvelId).subscribe({
      next: (res) => {
        this.paying = false;
        this.snack.open(res.message, 'Close', { duration: 5000 });
        this.load();
      },
      error: (err) => {
        this.paying = false;
        this.snack.open(this.errorText(err, 'Could not pay out the rotation'), 'Close', { duration: 5000 });
      }
    });
  }

  /** The backend answers with either {message} or {error}. */
  private errorText(err: any, fallback: string): string {
    return err?.error?.message || err?.error?.error || fallback;
  }

  advance(): void {
    if (!this.stokvelId) return;
    this.advancing = true;
    this.stokvelService.advanceRotation(this.stokvelId).subscribe({
      next: (res) => {
        this.advancing = false;
        this.snack.open(
          `✅ Rotation advanced to slot ${res.currentSlot} of ${res.totalSlots}`,
          'Close', { duration: 4000 }
        );
        this.load();
      },
      error: (err) => {
        this.advancing = false;
        this.snack.open(this.errorText(err, 'Could not advance rotation'), 'Close', { duration: 4000 });
      }
    });
  }

  reset(): void {
    if (!this.stokvelId) return;
    const confirmed = window.confirm(
      'Reset and re-shuffle the entire rotation queue?\nAll "has received" flags will be cleared.'
    );
    if (!confirmed) return;
    this.resetting = true;
    this.stokvelService.resetRotation(this.stokvelId).subscribe({
      next: () => {
        this.resetting = false;
        this.snack.open('✅ Rotation queue reset and shuffled.', 'Close', { duration: 4000 });
        this.load();
      },
      error: (err) => {
        this.resetting = false;
        this.snack.open(this.errorText(err, 'Could not reset rotation'), 'Close', { duration: 4000 });
      }
    });
  }

  trackByPosition(_: number, slot: RotationSlotDto): number {
    return slot.position;
  }
}

