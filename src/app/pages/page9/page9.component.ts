import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface QueryToken {
  type: 'property' | 'operator' | 'value' | 'logical';
  value: string;
  start: number;
  end: number;
}

interface CursorContext {
  type: 'property' | 'value' | 'logical' | 'unknown';
  currentToken?: QueryToken;
  previousToken?: QueryToken;
  partialText: string;
}

interface Suggestion {
  value: string;
  label: string;
  description?: string;
  type?: string;
}

interface PropertyDef {
  name: string;
  description: string;
  type: 'string' | 'enum' | 'number' | 'boolean';
  values?: string[];
}

interface DataItem {
  [key: string]: any;
}

@Component({
  selector: 'app-page9',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './page9.component.html',
  styleUrls: ['./page9.component.css']
})
export class Page9Component {
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;
  
  title = 'Smart Search Box';
  query = '';
  suggestions: Suggestion[] = [];
  selectedIndex = -1;
  filteredData: DataItem[] = [];
  showResults = false;

  // Define available properties for search
  propertyDefinitions: PropertyDef[] = [
    { name: 'status', description: 'Current status', type: 'enum', values: ['active', 'inactive', 'pending'] },
    { name: 'city', description: 'City name', type: 'string' },
    { name: 'country', description: 'Country name', type: 'enum', values: ['USA', 'Canada', 'UK', 'Germany', 'France'] },
    { name: 'age', description: 'Age in years', type: 'number' },
    { name: 'department', description: 'Department name', type: 'enum', values: ['Sales', 'Engineering', 'Marketing', 'HR'] },
    { name: 'role', description: 'Job role', type: 'string' },
    { name: 'experience', description: 'Years of experience', type: 'number' }
  ];

  // Sample data
  sampleData: DataItem[] = [
    { status: 'active', city: 'Seattle', country: 'USA', age: 28, department: 'Engineering', role: 'Developer', experience: 3 },
    { status: 'active', city: 'New York', country: 'USA', age: 32, department: 'Sales', role: 'Manager', experience: 8 },
    { status: 'inactive', city: 'London', country: 'UK', age: 45, department: 'Marketing', role: 'Director', experience: 15 },
    { status: 'pending', city: 'Toronto', country: 'Canada', age: 26, department: 'Engineering', role: 'Junior Developer', experience: 1 },
    { status: 'active', city: 'Berlin', country: 'Germany', age: 35, department: 'Engineering', role: 'Senior Developer', experience: 10 },
    { status: 'active', city: 'Paris', country: 'France', age: 29, department: 'HR', role: 'Recruiter', experience: 4 },
    { status: 'inactive', city: 'Seattle', country: 'USA', age: 50, department: 'Sales', role: 'VP Sales', experience: 20 },
    { status: 'active', city: 'San Francisco', country: 'USA', age: 31, department: 'Engineering', role: 'Tech Lead', experience: 7 },
    { status: 'pending', city: 'London', country: 'UK', age: 24, department: 'Marketing', role: 'Analyst', experience: 2 },
    { status: 'active', city: 'Vancouver', country: 'Canada', age: 27, department: 'Engineering', role: 'Developer', experience: 3 }
  ];

  constructor() {
    this.filteredData = [...this.sampleData];
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const cursorPos = input.selectionStart || 0;
    this.suggestions = this.getSuggestions(this.query, cursorPos);
    this.selectedIndex = -1;
  }

  onKeyDown(event: KeyboardEvent): void {
    if (this.suggestions.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
    } else if (event.key === 'Enter' && this.selectedIndex >= 0) {
      event.preventDefault();
      this.selectSuggestion(this.suggestions[this.selectedIndex]);
    } else if (event.key === 'Escape') {
      this.suggestions = [];
    }
  }

  selectSuggestion(suggestion: Suggestion): void {
    const cursorPos = this.searchInput.nativeElement.selectionStart || 0;
    const context = this.getCursorContext(this.query, cursorPos);
    
    if (context.currentToken) {
      // If current token is an operator (=), insert after it, don't replace it
      if (context.currentToken.type === 'operator') {
        this.query = 
          this.query.substring(0, context.currentToken.end) +
          suggestion.value +
          ' ' +
          this.query.substring(context.currentToken.end);
      } else {
        // Replace current token (property or value)
        this.query = 
          this.query.substring(0, context.currentToken.start) +
          suggestion.value +
          (context.type === 'property' ? '=' : ' ') +
          this.query.substring(context.currentToken.end);
      }
    } else if (context.partialText && context.partialText.length > 0) {
      // We're typing a partial property/value - replace the partial text
      const startPos = cursorPos - context.partialText.length;
      this.query = 
        this.query.substring(0, startPos) +
        suggestion.value +
        (context.type === 'property' ? '=' : ' ') +
        this.query.substring(cursorPos);
    } else {
      // Insert at current position (no partial text)
      this.query = 
        this.query.substring(0, cursorPos) +
        suggestion.value +
        (context.type === 'property' ? '=' : ' ') +
        this.query.substring(cursorPos);
    }
    
    this.suggestions = [];
    this.searchInput.nativeElement.focus();
    
    // Set cursor position after the inserted text
    setTimeout(() => {
      const newPos = this.query.length;
      this.searchInput.nativeElement.setSelectionRange(newPos, newPos);
    }, 0);
  }

  executeSearch(): void {
    if (!this.query.trim()) {
      this.filteredData = [...this.sampleData];
      this.showResults = true;
      return;
    }

    try {
      this.filteredData = this.filterData(this.query);
      this.showResults = true;
    } catch (error) {
      console.error('Search error:', error);
      this.filteredData = [];
      this.showResults = true;
    }
  }

  clearSearch(): void {
    this.query = '';
    this.suggestions = [];
    this.filteredData = [...this.sampleData];
    this.showResults = false;
  }

  closeSuggestions(): void {
    // Delay to allow click event on suggestions to fire first
    setTimeout(() => {
      this.suggestions = [];
    }, 200);
  }

  // Tokenization logic
  private tokenize(query: string): QueryToken[] {
    const tokens: QueryToken[] = [];
    // Updated regex to make the value part optional: ([^\s]+)? instead of ([^\s]+)
    const regex = /(\w+)(=)([^\s]+)?|(\bAND\b|\bOR\b)/gi;
    let match;
    
    while ((match = regex.exec(query)) !== null) {
      if (match[4]) {
        // Logical operator
        tokens.push({
          type: 'logical',
          value: match[4].toUpperCase(),
          start: match.index,
          end: match.index + match[4].length
        });
      } else if (match[1]) {
        // property=value or property=
        tokens.push({
          type: 'property',
          value: match[1],
          start: match.index,
          end: match.index + match[1].length
        });
        tokens.push({
          type: 'operator',
          value: '=',
          start: match.index + match[1].length,
          end: match.index + match[1].length + 1
        });
        
        // Only add value token if a value exists
        if (match[3]) {
          tokens.push({
            type: 'value',
            value: match[3],
            start: match.index + match[1].length + 1,
            end: match.index + match[0].length
          });
        }
      }
    }
    
    return tokens;
  }

  // Cursor context detection
  private getCursorContext(query: string, cursorPos: number): CursorContext {
    const tokens = this.tokenize(query);
    
    // Find token at cursor position
    const currentToken = tokens.find(t => cursorPos >= t.start && cursorPos <= t.end);
    
    if (currentToken) {
      // If we're on an operator (=), we're entering value context
      if (currentToken.type === 'operator') {
        // Find the property token that comes before this operator
        const prevToken = [...tokens].reverse().find(t => t.end <= currentToken.start && t.type === 'property');
        return {
          type: 'value',
          currentToken,
          previousToken: prevToken,
          partialText: query.substring(currentToken.end, cursorPos)
        };
      }
      
      return {
        type: currentToken.type,
        currentToken,
        partialText: query.substring(currentToken.start, cursorPos)
      };
    }
    
    // Check if we're just after an '=' sign
    if (cursorPos > 0 && query[cursorPos - 1] === '=') {
      const prevToken = [...tokens].reverse().find(t => t.end < cursorPos && t.type === 'property');
      return {
        type: 'value',
        previousToken: prevToken,
        partialText: ''
      };
    }
    
    // Check if we're after a space or at start
    if (cursorPos === 0 || query[cursorPos - 1] === ' ') {
      const prevToken = [...tokens].reverse().find(t => t.end < cursorPos);
      if (prevToken && prevToken.type === 'value') {
        return { type: 'logical', partialText: '' };
      }
      return { type: 'property', partialText: '' };
    }
    
    // Otherwise, we're typing something
    const lastSpace = query.lastIndexOf(' ', cursorPos - 1);
    const textSinceLast = query.substring(lastSpace + 1, cursorPos);
    
    if (textSinceLast.includes('=')) {
      const parts = textSinceLast.split('=');
      // Find the property token for this property name
      const propertyName = parts[0];
      const prevToken = [...tokens].reverse().find(t => t.value === propertyName && t.type === 'property');
      return { 
        type: 'value', 
        previousToken: prevToken,
        partialText: parts[1] || ''
      };
    }
    
    return { type: 'property', partialText: textSinceLast };
  }

  // Get suggestions based on context
  private getSuggestions(query: string, cursorPos: number): Suggestion[] {
    const context = this.getCursorContext(query, cursorPos);
    
    switch (context.type) {
      case 'property':
        return this.getPropertySuggestions(context.partialText);
      
      case 'value':
        const propertyName = context.previousToken?.value || 
                           (context.currentToken?.type === 'value' ? 
                             this.findPropertyForValue(query, context.currentToken) : null);
        if (propertyName) {
          return this.getValueSuggestions(propertyName, context.partialText);
        }
        return [];
      
      case 'logical':
        return [
          { value: 'AND', label: 'AND', description: 'Both conditions must match', type: 'logical' },
          { value: 'OR', label: 'OR', description: 'Either condition must match', type: 'logical' }
        ];
      
      default:
        return [];
    }
  }

  private findPropertyForValue(query: string, valueToken: QueryToken): string | null {
    const beforeValue = query.substring(0, valueToken.start);
    const match = beforeValue.match(/(\w+)=$/);
    return match ? match[1] : null;
  }

  private getPropertySuggestions(partial: string): Suggestion[] {
    return this.propertyDefinitions
      .filter(prop => prop.name.toLowerCase().startsWith(partial.toLowerCase()))
      .map(prop => ({
        value: prop.name,
        label: prop.name,
        description: prop.description,
        type: 'property'
      }));
  }

  private getValueSuggestions(propertyName: string, partial: string): Suggestion[] {
    const propDef = this.propertyDefinitions.find(p => p.name === propertyName);
    if (!propDef) return [];
    
    // For enum types, suggest from predefined values
    if (propDef.type === 'enum' && propDef.values) {
      // If no partial text or cursor just after =, show all enum values
      if (!partial || partial.trim() === '') {
        return propDef.values.map(v => ({ value: v, label: v, type: 'value' }));
      }
      // Otherwise filter based on what user has typed
      return propDef.values
        .filter(v => v.toLowerCase().includes(partial.toLowerCase()))
        .map(v => ({ value: v, label: v, type: 'value' }));
    }
    
    // For other types, suggest from actual data
    const uniqueValues = new Set(
      this.sampleData
        .map(item => item[propertyName])
        .filter(v => {
          if (v == null) return false;
          // If no partial text, show all values
          if (!partial || partial.trim() === '') return true;
          // Otherwise filter based on what user has typed
          return v.toString().toLowerCase().includes(partial.toLowerCase());
        })
    );
    
    return Array.from(uniqueValues)
      .slice(0, 10)
      .map(v => ({ value: v.toString(), label: v.toString(), type: 'value' }));
  }

  // Filter data based on query
  private filterData(query: string): DataItem[] {
    const tokens = this.tokenize(query);
    
    // Build conditions from tokens
    const conditions: Array<{ property: string; value: string; operator: string }> = [];
    const logicalOps: string[] = [];
    
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type === 'property' && i + 2 < tokens.length && 
          tokens[i + 1].type === 'operator' && tokens[i + 2].type === 'value') {
        conditions.push({
          property: tokens[i].value,
          operator: tokens[i + 1].value,
          value: tokens[i + 2].value
        });
        i += 2; // Skip operator and value
      } else if (tokens[i].type === 'logical') {
        logicalOps.push(tokens[i].value);
      }
    }
    
    if (conditions.length === 0) return [...this.sampleData];
    
    // Filter data
    return this.sampleData.filter(item => {
      let result = this.matchesCondition(item, conditions[0]);
      
      for (let i = 1; i < conditions.length; i++) {
        const matches = this.matchesCondition(item, conditions[i]);
        const operator = logicalOps[i - 1] || 'AND';
        
        if (operator === 'AND') {
          result = result && matches;
        } else {
          result = result || matches;
        }
      }
      
      return result;
    });
  }

  private matchesCondition(item: DataItem, condition: { property: string; value: string }): boolean {
    const itemValue = item[condition.property];
    if (itemValue == null) return false;
    
    return itemValue.toString().toLowerCase() === condition.value.toLowerCase();
  }
}
