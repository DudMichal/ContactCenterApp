import { Injectable, signal } from '@angular/core';
import { ContactStep1Data, ContactStep2Data } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactFormStateService {
  readonly step1Data = signal<ContactStep1Data>({ name: '', email: '' });
  readonly step2Data = signal<ContactStep2Data>({ message: '' });

  reset(): void {
    this.step1Data.set({ name: '', email: '' });
    this.step2Data.set({ message: '' });
  }
}
