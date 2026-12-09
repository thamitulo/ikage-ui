import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {MaterialModule} from "../../material.module";
import { Observable } from 'rxjs';
import { PlatformStats, PlatformStatsService } from '../../services/stats/platform-stats.service';


@Component({
  selector: 'about-us',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MaterialModule
  ],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent {
  /** Real figures; null hides them. */
  readonly stats$: Observable<PlatformStats | null>;

  constructor(platformStats: PlatformStatsService) {
    this.stats$ = platformStats.figures$; // hidden until at least R500 has been paid in
  }

  onDocumentDownload(documentType: string): void {
    // Need to Track document downloads for analytics
    console.log(`Document downloaded: ${documentType}`);
  }
}
