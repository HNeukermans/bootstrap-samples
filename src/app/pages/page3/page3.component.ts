import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-page3',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule],
  templateUrl: './page3.component.html',
  styleUrls: ['./page3.component.css']
})
export class Page3Component {
  title = 'Page 3 - Enhanced Dropdown';
  selectedOption: string = '';
  selectedNgOption: string = '';
  searchTerm: string = '';
  isDropdownOpen: boolean = false;
  
  options = [
    { value: 'option1', label: 'Apple' },
    { value: 'option2', label: 'Banana' },
    { value: 'option3', label: 'Cherry' },
    { value: 'option4', label: 'Dragon Fruit' },
    { value: 'option5', label: 'Elderberry' },
    { value: 'option6', label: 'Fig' },
    { value: 'option7', label: 'Grape' },
    { value: 'option8', label: 'Honeydew' },
    { value: 'option9', label: 'Kiwi' },
    { value: 'option10', label: 'Lemon' }
  ];

  constructor() {
    console.log('Page3Component constructor called');
  }

  get filteredOptions() {
    if (!this.searchTerm) {
      return this.options;
    }
    return this.options.filter(option => 
      option.label.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get selectedLabel() {
    const option = this.options.find(opt => opt.value === this.selectedOption);
    return option ? option.label : 'Select an option...';
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
    if (this.isDropdownOpen) {
      this.searchTerm = '';
    }
  }

  selectOption(value: string) {
    this.selectedOption = value;
    this.isDropdownOpen = false;
    console.log('Selected option:', value);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const dropdown = target.closest('.custom-dropdown');
    
    if (!dropdown && this.isDropdownOpen) {
      this.isDropdownOpen = false;
    }
  }

  closeDropdown() {
    setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200);
  }
}