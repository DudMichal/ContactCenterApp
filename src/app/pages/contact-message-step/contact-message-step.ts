import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { form, maxLength, FormField, FormRoot } from '@angular/forms/signals';
import { ContactFormStateService } from '../../services/contact-form-state.service';
import { ContactService } from '../../services/contact.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact-message-step',
  imports: [FormField, FormRoot, RouterLink],
  templateUrl: './contact-message-step.html',
  styleUrl: './contact-message-step.scss',
})
export class ContactMessageStepComponent {
  private readonly formState = inject(ContactFormStateService);
  private readonly contactService = inject(ContactService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly messageForm = form(this.formState.step2Data, f => {
    maxLength(f.message, 500);
  });

  constructor() {
    const step1 = this.formState.step1Data();
    if (!step1.name || !step1.email) {
      this.router.navigate(['/contacts/new/details']);
    }
  }

  protected get messageLength(): number {
    return this.formState.step2Data().message.length;
  }

  submitContact(): void {
    if (this.messageForm().invalid()) {
      this.messageForm.message().markAsTouched();
      this.toastService.show('Please fix the errors before submitting.', 'error');
      return;
    }

    const step1 = this.formState.step1Data();
    const step2 = this.formState.step2Data();

    this.contactService.add({
      name: step1.name,
      email: step1.email,
      message: step2.message,
    });

    this.toastService.show('Contact created successfully!', 'success');
    this.formState.reset();
    this.router.navigate(['/contacts']);
  }
}
