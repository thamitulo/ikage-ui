import { Component, HostListener, OnInit } from '@angular/core';
import { MobilePlatformService } from './services/mobile-platform.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    standalone: false
})
export class AppComponent implements OnInit {
  title = 'ikage-ui';

  /** true when running inside a native Android/iOS app */
  get isNative(): boolean {
    return this.platformService.isNative;
  }

  constructor(private platformService: MobilePlatformService) {}

  /**
   * In-page links such as <a href="#fees">. With <base href="/"> the browser would resolve them to /#fees and
   * leave the page, so scroll to the section here instead: in the web layout and in the app's scrolling shell.
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]');
    const id = link?.getAttribute('href')?.slice(1);
    if (!id) return;
    const target = document.getElementById(decodeURIComponent(id));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async ngOnInit(): Promise<void> {
    // Initialize native mobile plugins (StatusBar, SplashScreen, back-button, etc.)
    await this.platformService.initializeApp();
  }
}
