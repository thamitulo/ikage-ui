import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import {Observable, map, last, take, switchMap} from 'rxjs';
import { AuthService } from '@auth0/auth0-angular';
import { trigger, transition, style, animate } from '@angular/animations';
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatDialog } from "@angular/material/dialog";
import { PageEvent } from "@angular/material/paginator";
import { Router, RouterLink } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { StokvelService } from "../../services/stokvel/stokvel.service";
import { StokvelResponse } from "../../models";
import { JoinStokvelModalComponent } from "../../components/stokvel-join/join-stokvel-modal";
import { AppUser, UserService } from "../../services/user/user-service.service";
import {stokvelMemberCount} from "../../components/dashboard/stats.util";
import { PlatformStats, PlatformStatsService } from "../../services/stats/platform-stats.service";

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, MaterialModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('600ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('600ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  today = new Date();
  currentIndex = 0;

  pageSize = 3;
  currentPage = 0;
  totalStokvels = 0;
  pagedStokvels: StokvelResponse[] = [];

  currentUser$: Observable<AppUser | null>;
  isAuthenticated$: Observable<boolean>;

  isLoading = true;

  images = [
    'assets/hero/hero1.png',
    'assets/hero/hero2.png',
    'assets/hero/hero3.png',
  ];

  userName$: Observable<string | null> = new Observable();
  searchValue = '';

  /** Floating particles for hero background */
  particles = Array.from({ length: 20 }, () => ({
    x: Math.random() * 100 + '%',
    y: Math.random() * 100 + '%',
    delay: (Math.random() * 6).toFixed(1) + 's',
    duration: (4 + Math.random() * 6).toFixed(1) + 's',
  }));

  steps = [
    { icon: 'person_add', title: 'Create Account',    desc: 'Sign up free in under 60 seconds. No paperwork.' },
    { icon: 'group_add',  title: 'Form Your Group',   desc: 'Invite members or join an existing public stokvel.' },
    { icon: 'payments',   title: 'Contribute',         desc: 'Set up recurring digital contributions easily.' },
    { icon: 'celebration',title: 'Receive Payouts',   desc: 'Get your lump-sum payout on your scheduled rotation.' },
  ];

  stokvelTypes = [
    { icon: 'trending_up', name: 'Investment Club',    desc: 'Pool resources to invest together.',           bannerClass: 'banner-investment' },
    { icon: 'home',        name: 'Property Stokvel',   desc: 'Save collectively for real estate goals.',     bannerClass: 'banner-property' },
    { icon: 'diversity_3', name: 'Family Fund',        desc: 'Family-centred financial support savings.',    bannerClass: 'banner-family' },
    { icon: 'favorite',    name: 'Burial Society',     desc: 'Dignified cover for unexpected costs.',        bannerClass: 'banner-burial' },
    { icon: 'autorenew',   name: 'Rotational Savings', desc: 'Classic stokvel: take turns receiving payouts.', bannerClass: 'banner-rotational' },
    { icon: 'savings',     name: 'Contribution',       desc: 'Regular savings towards a shared goal.',       bannerClass: 'banner-contribution' },
    { icon: 'agriculture', name: 'Livestock',          desc: 'Group buying power for livestock purchases.',  bannerClass: 'banner-livestock' },
    { icon: 'celebration', name: 'Party / Events',     desc: 'Fund celebrations and community events.',      bannerClass: 'banner-party' },
  ];

  /** Real figures (members, money paid in and out); null hides them. */
  stats$: Observable<PlatformStats | null>;
  /** The stats card's figures: null until enough has been paid in to be worth showing. */
  figures$: Observable<PlatformStats | null>;

  typeImgClassMap: any = {
    'Savings': 'education-img',
    'Grocery': 'investment-img',
    'Property': 'property-img'
  };


  constructor(
    private router: Router,
    public authService: AuthService,
    private userService: UserService,
    private stokvelService: StokvelService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private http: HttpClient,
    platformStats: PlatformStatsService
  ) {
    this.stats$ = platformStats.stats$;
    this.figures$ = platformStats.figures$;
    this.currentUser$ = this.userService.user$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  ngOnInit() {
    this.userName$ = this.authService.user$.pipe(
      map(user => user?.name || user?.email || null)
    );
    this.loadStokvels();
  }

  loadStokvels() {
    this.isLoading = true;

    this.stokvelService.getPublicStokvels(this.currentPage, this.pageSize)
      .subscribe({
        next: (response) => {
          this.pagedStokvels = response.content;
          this.totalStokvels = response.totalElements;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading stokvels:', error);
          this.isLoading = false;
          this.snackBar.open('Failed to load stokvels. Please try again.', 'Close', { duration: 3000 });
          this.pagedStokvels = [];
          this.totalStokvels = 0;
        }
      });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadStokvels(); // Fetch new page from server
  }

  getImageClass(type: string): string {
    return this.typeImgClassMap[type] || 'default-img';
  }

  search() {
    console.log('Searching for', this.searchValue);
  }

  createNewStokvel(): void {
    this.router.navigate(['/create-stokvel']);
  }

  startStokvel() { console.log('Navigate to start stokvel'); }

  joinStokvel(stokvel: StokvelResponse): void {
    this.isAuthenticated$.pipe(take(1)).subscribe(isAuthenticated => {
      if (!isAuthenticated) {
        this.authService.loginWithRedirect({
          appState: { target: '/home' }
        });
        return;
      }

      this.currentUser$.pipe(take(1)).subscribe(user => {
        if (!user?.id) {
          console.error('User ID not available');
          return;
        }

        const dialogRef = this.dialog.open(JoinStokvelModalComponent, {
          width: '600px',
          data: {
            stokvelId: stokvel.id,
            stokvelName: stokvel.name,
            currentUserId: user.id,
            userName: user.name || user.email,
            userProfile: user,
            monthlyContribution: stokvel.monthlyContribution || 0
          }
        });

        dialogRef.afterClosed().subscribe(result => {
          if (result) {
            this.snackBar.open('Join request submitted!', 'Close', { duration: 3000 });
          }
        });
      });
    });
  }

  learnMore() { console.log('Learn more'); }

  getTypeBannerClass(type: string): string {
    const map: Record<string, string> = {
      INVESTMENT: 'banner-investment', PROPERTY: 'banner-property',
      FAMILY: 'banner-family', BURIAL: 'banner-burial',
      ROTATIONAL: 'banner-rotational', CONTRIBUTION: 'banner-contribution',
      LIVESTOCK: 'banner-livestock', PARTY: 'banner-party',
    };
    return map[type?.toUpperCase()] ?? 'banner-default';
  }

  getTypeIcon(type: string): string {
    const map: Record<string, string> = {
      INVESTMENT: 'trending_up', PROPERTY: 'home', FAMILY: 'diversity_3',
      BURIAL: 'favorite', ROTATIONAL: 'autorenew', CONTRIBUTION: 'savings',
      LIVESTOCK: 'agriculture', PARTY: 'celebration',
    };
    return map[type?.toUpperCase()] ?? 'savings';
  }

  getTypeLabel(type: string): string {
    const map: Record<string, string> = {
      INVESTMENT: 'Investment Club', PROPERTY: 'Property Stokvel',
      FAMILY: 'Family Fund', BURIAL: 'Burial Society',
      ROTATIONAL: 'Rotational', CONTRIBUTION: 'Contribution',
      LIVESTOCK: 'Livestock', PARTY: 'Party / Events',
    };
    return map[type?.toUpperCase()] ?? type;
  }

  openCampaign(campaignId: any) {
    if (campaignId?.id) {
      this.router.navigate(['/stokvels', campaignId.id]);
    }
  }

  login() {
    this.authService.loginWithRedirect({ appState: { target: '/dashboard' } });
  }

  getCollectedAmount(stokvel: any): number { return stokvel.contributionAmount || 0; }

  getProgress(stokvel: any): number {
    const collected = this.getCollectedAmount(stokvel);
    return Math.min((collected / (stokvel.targetAmount || 1)) * 100);
  }

  getRemainingAmount(stokvel: any): number {
    const remaining = stokvel.targetAmount - this.getCollectedAmount(stokvel);
    return remaining > 0 ? remaining : 0;
  }

  getProgressColor(stokvel: any): string {
    const progress = this.getProgress(stokvel);
    if (progress >= 100) return 'warn';
    if (progress >= 50) return 'accent';
    return 'primary';
  }

  hasReachedGoal(stokvel: any): boolean {
    return this.getProgress(stokvel) >= 100;
  }

  protected readonly last = last;
  protected readonly length = length;
  protected readonly stokvelMemberCount = stokvelMemberCount;
}
