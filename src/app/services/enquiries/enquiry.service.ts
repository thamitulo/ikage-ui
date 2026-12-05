import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type EnquiryKind = 'CONTACT' | 'NEWSLETTER' | 'PRESS_UPDATES';

export interface Enquiry {
  kind: EnquiryKind;
  email: string;
  name?: string;
  phone?: string;
  subject?: string;
  message?: string;
  /** Honeypot: the forms hide it, so only bots fill it in. */
  website?: string;
}

/** The public site's contact form and newsletter sign-ups; the backend emails them to the support inbox. */
@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly url = `${environment.apiUrl}public/enquiries`;

  constructor(private http: HttpClient) {}

  send(enquiry: Enquiry): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(this.url, enquiry);
  }

  /** The backend's own words for a refusal (too many, mail down), or a fallback. */
  static errorText(err: HttpErrorResponse, fallback: string): string {
    return err?.error?.message || fallback;
  }
}
