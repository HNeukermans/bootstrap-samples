import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page7',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './page7.component.html',
  styleUrls: ['./page7.component.css']
})
export class Page7Component {
  title = 'Page 7 - Form Example';
  
  formData = {
    firstName: '',
    lastName: '',
    gender: 'unknown',
    hasJob: false
  };

  genderOptions = [
    { value: 'unknown', label: 'Unknown' },
    { value: 'female', label: 'Female' },
    { value: 'male', label: 'Male' }
  ];

  constructor() {
    console.log('Page7Component constructor called');
  }

  onSubmit() {
    console.log('Form submitted:', this.formData);
    //alert(`Form Data:\nFirst Name: ${this.formData.firstName}\nLast Name: ${this.formData.lastName}\nGender: ${this.formData.gender}\nHas Job: ${this.formData.hasJob}`);
  }
}