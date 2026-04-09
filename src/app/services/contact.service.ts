import { Injectable, signal } from '@angular/core';
import { Contact } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly contacts = signal<Contact[]>([]);
  readonly allContacts = this.contacts.asReadonly();

  add(data: Omit<Contact, 'id' | 'createdAt'>): Contact {
    const contact: Contact = {
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date(),
    };
    this.contacts.update(list => [...list, contact]);
    return contact;
  }

  getById(id: string): Contact | undefined {
    return this.contacts().find(c => c.id === id);
  }
}
