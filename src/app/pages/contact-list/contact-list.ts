import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss',
})
export class ContactListComponent {
  private readonly contactService = inject(ContactService);

  protected readonly searchTerm = signal('');
  private readonly debouncedSearchTerm = signal('');

  protected readonly filteredContacts = computed(() => {
    const term = this.debouncedSearchTerm().toLowerCase();
    const contacts = this.contactService.allContacts();
    if (!term) return contacts;
    return contacts.filter(
      c => c.name.toLowerCase().includes(term) || c.email.toLowerCase().includes(term),
    );
  });

  constructor() {
    effect(onCleanup => {
      const term = this.searchTerm();
      const timer = setTimeout(() => this.debouncedSearchTerm.set(term), 500);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
