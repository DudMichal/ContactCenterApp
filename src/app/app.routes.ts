import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'contacts', pathMatch: 'full' },
  {
    path: 'contacts',
    loadComponent: () =>
      import('./pages/contact-list/contact-list').then(m => m.ContactListComponent),
  },
  {
    path: 'contacts/new/details',
    loadComponent: () =>
      import('./pages/contact-details-step/contact-details-step').then(
        m => m.ContactDetailsStepComponent,
      ),
  },
  {
    path: 'contacts/new/message',
    loadComponent: () =>
      import('./pages/contact-message-step/contact-message-step').then(
        m => m.ContactMessageStepComponent,
      ),
  },
  {
    path: 'contacts/:id',
    loadComponent: () =>
      import('./pages/contact-detail/contact-detail').then(m => m.ContactDetailComponent),
  },
];
