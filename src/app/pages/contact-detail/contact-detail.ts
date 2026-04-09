import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-detail',
  imports: [RouterLink, DatePipe],
  templateUrl: './contact-detail.html',
  styleUrl: './contact-detail.scss',
})
export class ContactDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly contactService = inject(ContactService);

  protected readonly contact = computed(() => {
    const id = this.route.snapshot.params['id'];
    return this.contactService.getById(id);
  });
}
