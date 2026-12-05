import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import {FormBuilder, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';

import { MatSnackBar } from '@angular/material/snack-bar';
import {MaterialModule} from "../../material.module";
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { EnquiryService } from '../../services/enquiries/enquiry.service';
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  // Contact form
  contactForm: FormGroup;
  isSubmitting: boolean = false;

  /** International format, no + or leading 0: wa.me needs it so. */
  readonly whatsappNumber: string = '27788778174';
  readonly supportEmail: string = 'support@ikage.co.za';
  readonly supportPhone: string = '0788778174';
  readonly emergencyPhone: string = '0788778174';

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router,
    private enquiries: EnquiryService
  ) {
    this.contactForm = this.createContactForm();
  }

  // Create contact form
  private createContactForm(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      website: ['']
    });
  }

  openWhatsAppChat(): void {
    const message = `Hello iKage support! I need assistance with:`;
    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');

    this.snackBar.open('Opening WhatsApp...', 'Close', {
      duration: 3000
    });
  }

  // Open email client
  openEmail(): void {
    const subject = 'iKage Support Request';
    const body = `Hello iKage team,\n\nI would like to get help with:\n\n`;
    const url = `mailto:${this.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
  }

  // Call support
  callSupport(): void {
    window.open(`tel:${this.supportPhone}`, '_self');
  }

  // Call emergency support
  callEmergency(): void {
    window.open(`tel:${this.emergencyPhone}`, '_self');
  }

  // Open help center
  openHelpCenter(): void {
    this.router.navigate(['/help-center']);
  }

  // Submit contact form: the backend emails it to the support inbox
  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.snackBar.open('Please fill in all required fields correctly', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }
    const f = this.contactForm.value;
    this.isSubmitting = true;
    this.enquiries.send({
      kind: 'CONTACT',
      name: `${f.firstName} ${f.lastName}`.trim(),
      email: f.email,
      phone: f.phone || undefined,
      subject: f.subject,
      message: f.message,
      website: f.website || undefined
    }).pipe(finalize(() => this.isSubmitting = false)).subscribe({
      next: () => {
        this.snackBar.open("Thank you for your message! We'll get back to you within 24 hours.", 'Close', {
          duration: 5000,
          panelClass: ['success-snackbar']
        });
        this.contactForm.reset({ website: '' });
      },
      error: (err: HttpErrorResponse) => {
        this.snackBar.open(
          EnquiryService.errorText(err, `We could not send that. Please email us at ${this.supportEmail}.`),
          'Close', { duration: 6000, panelClass: ['error-snackbar'] });
      }
    });
  }

  // Get current year for footer
  get currentYear(): number {
    return new Date().getFullYear();
  }
}
