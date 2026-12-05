import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Clipboard } from '@angular/cdk/clipboard';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { EnquiryService } from '../../services/enquiries/enquiry.service';

@Component({
  selector: 'app-press',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './press.component.html',
  styleUrl: './press.component.scss',
  standalone: true
})
export class PressComponent implements OnInit {
  newsletterForm: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private clipboard: Clipboard,
    private enquiries: EnquiryService
  ) {
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      consent: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {}

  shareArticle(): void {
    const articleUrl = 'https://www.itweb.co.za/article/estokvel-turns-stokvels-into-business-entities/KwbrpOqgjpAMDLZn';
    const articleTitle = 'eStokvel turns stokvels into business entities - ITWeb';
    const shareText = `Check out this article about iKage transforming traditional stokvels into business entities:`;

    if (navigator.share) {
      navigator.share({
        title: articleTitle,
        text: shareText,
        url: articleUrl
      }).catch(error => {
        console.log('Error sharing:', error);
        this.copyToClipboard(articleUrl);
      });
    } else {
      this.copyToClipboard(articleUrl);
    }
  }

  private copyToClipboard(text: string): void {
    this.clipboard.copy(text);
    this.snackBar.open('Article link copied to clipboard!', 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  /** The logo is in the app; photos and the press kit are sent on request by the press team. */
  downloadAsset(assetType: string): void {
    if (assetType === 'logos') {
      const a = document.createElement('a');
      a.href = 'assets/brand/ikage-mark.svg';
      a.download = 'ikage-logo.svg';
      a.click();
      return;
    }
    const what = assetType === 'photos' ? 'team photos' : 'press kit';
    const subject = `Request: iKage ${what}`;
    const body = `Dear iKage Press Team,\n\nPlease send me the iKage ${what}.\n\nBest regards,\n[Your Name]\n[Your Media Outlet]`;
    window.open(`mailto:press@ikage.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  }

  openContactForm(): void {
    const email = 'press@ikage.co.za';
    const subject = 'Press Inquiry - iKage';
    const body = `Dear iKage Press Team,\n\nI would like to inquire about:\n\n[Please describe your inquiry here]\n\nBest regards,\n[Your Name]\n[Your Media Outlet]`;

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
  }

  onSubmitNewsletter(): void {
    if (this.newsletterForm.invalid || this.isSubmitting) return;
    this.isSubmitting = true;
    this.enquiries.send({ kind: 'PRESS_UPDATES', email: this.newsletterForm.value.email })
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe({
        next: () => {
          this.newsletterForm.reset({ email: '', consent: false });
          this.snackBar.open('Thank you for subscribing to our press updates!', 'Close', {
            duration: 4000,
            panelClass: ['success-snackbar']
          });
        },
        error: (err: HttpErrorResponse) => this.snackBar.open(
          EnquiryService.errorText(err, 'We could not subscribe you just now. Please try again.'),
          'Close', { duration: 5000, panelClass: ['error-snackbar'] })
      });
  }
}
