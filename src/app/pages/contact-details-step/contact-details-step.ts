import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { form, required, email, FormField, FormRoot } from '@angular/forms/signals';
import { ContactFormStateService } from '../../services/contact-form-state.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact-details-step',
  imports: [FormField, FormRoot, RouterLink],
  templateUrl: './contact-details-step.html',
  styleUrl: './contact-details-step.scss',
})
export class ContactDetailsStepComponent {
  private readonly formState = inject(ContactFormStateService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  protected readonly detailsForm = form(this.formState.step1Data, f => {
    required(f.name);
    required(f.email);
    email(f.email);
  });

  goToStep2(): void {
    if (this.detailsForm().invalid()) {
      this.detailsForm.name().markAsTouched();
      this.detailsForm.email().markAsTouched();
      this.toastService.show('Please fix the errors before proceeding.', 'error');
      return;
    }
    this.router.navigate(['/contacts/new/message']);
  }
}
