import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface EmailTemplate {
  title: string;
  isCustom: boolean;
  lastUsed?: Date;
  useCount: number;
}

@Component({
  selector: 'app-page10',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './page10.component.html',
  styleUrls: ['./page10.component.css']
})
export class Page10Component implements OnInit {
  @ViewChild('titleInput') titleInput!: ElementRef<HTMLInputElement>;
  
  title = 'Email Invitation Title Composer';
  emailTitle = '';
  suggestions: string[] = [];
  recentSuggestions: string[] = [];
  otherSuggestions: string[] = [];
  selectedIndex = -1;
  showSuggestions = false;
  
  private readonly STORAGE_KEY = 'email-invitation-titles';
  private allTitles: EmailTemplate[] = [];
  
  // Pre-defined default titles
  defaultTitles: string[] = [
    'You are invited to our special event',
    'We would like you to come to the event',
    'Join us for an exciting event',
    'You\'re invited! Save the date',
    'Please join us for a celebration',
    'We cordially invite you to attend',
    'Your presence is requested at our event',
    'Come celebrate with us',
    'You are invited to join us',
    'Special invitation just for you',
    'Don\'t miss this special event',
    'We hope you can join us',
    'Mark your calendar for this event',
    'An invitation to remember',
    'Be our guest at this exclusive event'
  ];

  ngOnInit(): void {
    this.loadTitles();
  }

  onInput(): void {
    if (!this.emailTitle.trim()) {
      this.suggestions = [];
      this.recentSuggestions = [];
      this.otherSuggestions = [];
      this.showSuggestions = false;
      this.selectedIndex = -1;
      return;
    }

    // Filter suggestions based on input
    const query = this.emailTitle.toLowerCase();
    const matchedTemplates = this.allTitles
      .filter(template => template.title.toLowerCase().includes(query))
      .sort((a, b) => {
        // Sort by: custom first, then by use count, then by last used
        if (a.isCustom !== b.isCustom) {
          return a.isCustom ? -1 : 1;
        }
        if (a.useCount !== b.useCount) {
          return b.useCount - a.useCount;
        }
        if (a.lastUsed && b.lastUsed) {
          return b.lastUsed.getTime() - a.lastUsed.getTime();
        }
        return 0;
      });

    // Get top 3 recently used custom titles
    const recentCustomTitles = matchedTemplates
      .filter(t => t.isCustom && t.useCount > 0)
      .slice(0, 3)
      .map(t => t.title);

    // Get the rest (excluding the top 3 recent)
    const otherTitles = matchedTemplates
      .filter(t => !recentCustomTitles.includes(t.title))
      .slice(0, 10)
      .map(t => t.title);

    this.recentSuggestions = recentCustomTitles;
    this.otherSuggestions = otherTitles;
    this.suggestions = [...recentCustomTitles, ...otherTitles];
    this.showSuggestions = this.suggestions.length > 0;
    this.selectedIndex = -1;
  }

  onKeyDown(event: KeyboardEvent): void {
    if (!this.showSuggestions || this.suggestions.length === 0) {
      if (event.key === 'Enter') {
        this.saveTitle();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (this.selectedIndex >= 0) {
        this.selectSuggestion(this.suggestions[this.selectedIndex]);
      } else {
        this.saveTitle();
      }
    } else if (event.key === 'Escape') {
      this.showSuggestions = false;
      this.selectedIndex = -1;
    }
  }

  selectSuggestion(suggestion: string): void {
    this.emailTitle = suggestion;
    this.showSuggestions = false;
    this.suggestions = [];
    this.selectedIndex = -1;
    
    // Update usage stats
    this.updateTitleUsage(suggestion);
    
    this.titleInput?.nativeElement.focus();
  }

  saveTitle(): void {
    const trimmedTitle = this.emailTitle.trim();
    
    if (!trimmedTitle) {
      return;
    }

    // Check if title already exists
    const existingTemplate = this.allTitles.find(
      t => t.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (existingTemplate) {
      // Update existing
      this.updateTitleUsage(existingTemplate.title);
    } else {
      // Add new custom title
      const newTemplate: EmailTemplate = {
        title: trimmedTitle,
        isCustom: true,
        lastUsed: new Date(),
        useCount: 1
      };
      this.allTitles.push(newTemplate);
      this.saveTitles();
    }

    this.showSuggestions = false;
    alert('Email title saved! This title will now appear in suggestions.');
  }

  clearTitle(): void {
    this.emailTitle = '';
    this.suggestions = [];
    this.showSuggestions = false;
    this.selectedIndex = -1;
    this.titleInput?.nativeElement.focus();
  }

  closeSuggestions(): void {
    setTimeout(() => {
      this.showSuggestions = false;
      this.selectedIndex = -1;
    }, 200);
  }

  deleteCustomTitle(titleToDelete: string): void {
    if (confirm(`Are you sure you want to delete "${titleToDelete}"?`)) {
      this.allTitles = this.allTitles.filter(t => t.title !== titleToDelete);
      this.saveTitles();
    }
  }

  getCustomTitles(): EmailTemplate[] {
    return this.allTitles
      .filter(t => t.isCustom)
      .sort((a, b) => {
        if (a.lastUsed && b.lastUsed) {
          return b.lastUsed.getTime() - a.lastUsed.getTime();
        }
        return b.useCount - a.useCount;
      });
  }

  resetToDefaults(): void {
    if (confirm('This will remove all custom titles and reset to defaults. Continue?')) {
      localStorage.removeItem(this.STORAGE_KEY);
      this.loadTitles();
      this.emailTitle = '';
      this.suggestions = [];
      this.showSuggestions = false;
    }
  }

  private loadTitles(): void {
    // Load custom titles from localStorage
    const stored = localStorage.getItem(this.STORAGE_KEY);
    const customTitles: EmailTemplate[] = stored ? JSON.parse(stored) : [];
    
    // Convert date strings back to Date objects
    customTitles.forEach(t => {
      if (t.lastUsed) {
        t.lastUsed = new Date(t.lastUsed);
      }
    });

    // Combine defaults and custom titles
    const defaultTemplates: EmailTemplate[] = this.defaultTitles.map(title => ({
      title,
      isCustom: false,
      useCount: 0
    }));

    this.allTitles = [...customTitles, ...defaultTemplates];
  }

  private saveTitles(): void {
    const customTitles = this.allTitles.filter(t => t.isCustom);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(customTitles));
  }

  private updateTitleUsage(title: string): void {
    const template = this.allTitles.find(
      t => t.title.toLowerCase() === title.toLowerCase()
    );
    
    if (template) {
      template.useCount++;
      template.lastUsed = new Date();
      
      if (template.isCustom) {
        this.saveTitles();
      }
    }
  }
}
