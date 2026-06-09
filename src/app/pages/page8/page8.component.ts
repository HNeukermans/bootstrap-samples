import { Component, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsModalService, BsModalRef, ModalModule } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-page8',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule, ModalModule],
  providers: [BsModalService],
  templateUrl: './page8.component.html',
  styleUrls: ['./page8.component.css']
})
export class Page8Component {
  title = 'Page 8 - Modal with Form';
  modalRef?: BsModalRef;
  
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    profession: null,
    gender: 'unknown',
    hasJob: false,
    country: null,
    address: '',
    city: '',
    company: '',
    accountOwner: '',
    vatNumber: ''
  };

  genderOptions = [
    { value: 'unknown', label: 'Unknown' },
    { value: 'female', label: 'Female' },
    { value: 'male', label: 'Male' }
  ];

  countryOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
    { value: 'cn', label: 'China' },
    { value: 'in', label: 'India' },
    { value: 'br', label: 'Brazil' }
  ];

  professionOptions = [
    { value: 'dc', label: 'Doctor' },
    { value: 'en', label: 'Engineer' },
    { value: 'te', label: 'Teacher' },
    { value: 'de', label: 'Designer' },
    { value: 'pr', label: 'Programmer' },
    { value: 'ma', label: 'Manager' }
  ];

  constructor(private modalService: BsModalService) {
    console.log('Page8Component constructor called');
  }

  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template, { class: 'modal-lg' });
  }

  closeModal() {
    this.modalRef?.hide();
  }

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // Close modal after submission
    this.closeModal();
  }
}
