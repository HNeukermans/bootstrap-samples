import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  title = 'Angular Bootstrap Tabs';
  activeTab = 'tab1';
  showButton = {
    tab1: false,
    tab2: false,
    tab3: false
  };

  constructor() {
    console.log('HomeComponent constructor called');
  }

  ngOnInit() {
  }

  setActiveTab(tabId: string) {
    console.log('Setting active tab to:', tabId);
    this.activeTab = tabId;
  }

  onScroll(event: Event, tabId: string) {
    const element = event.target as HTMLElement;
    const scrollThreshold = 50; // Show button after scrolling 50px
    
    console.log(`Scrolling in ${tabId}, scrollTop: ${element.scrollTop}`);
    
    if (tabId === 'tab1') {
      this.showButton.tab1 = element.scrollTop > scrollThreshold;
    } else if (tabId === 'tab2') {
      this.showButton.tab2 = element.scrollTop > scrollThreshold;
    } else if (tabId === 'tab3') {
      this.showButton.tab3 = element.scrollTop > scrollThreshold;
    }
    
    console.log('Show button state:', this.showButton);
  }

  testConsoleLog() {
    console.log('🔥 BUTTON CLICKED - MANUAL TEST');
    window.console.log('🔥 WINDOW BUTTON CLICKED - MANUAL TEST');
    alert('Button clicked! Check console for logs.');
  }
}