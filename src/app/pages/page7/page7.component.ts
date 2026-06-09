import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { compileFactoryFunction } from '@angular/compiler';

@Component({
  selector: 'app-page7',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule],
  templateUrl: './page7.component.html',
  styleUrls: ['./page7.component.css']
})
export class Page7Component {
  title = 'Page 7 - Form Example';
  
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    profession: null,
    gender: 'unknown',
    hasJob: false,
    country: null,
    address: '',
    company: '',
    city: ''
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
    { value: 'ar', label: 'Artist' },
    { value: 'mu', label: 'Musician' },
    { value: 'sc', label: 'Scientist' }
  ];

  constructor() {
    console.log('Page7Component constructor called');
  }

  onSubmit() {
    console.log('Form submitted:', this.formData);
    //alert(`Form Data:\nFirst Name: ${this.formData.firstName}\nLast Name: ${this.formData.lastName}\nGender: ${this.formData.gender}\nHas Job: ${this.formData.hasJob}`);
  }
}