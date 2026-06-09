import { Component, OnInit, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BsModalService, BsModalRef, ModalModule } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-page4',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxDatatableModule, ModalModule],
  providers: [BsModalService],
  templateUrl: './page4.component.html',
  styleUrls: ['./page4.component.css']
})
export class Page4Component implements OnInit {
  title = 'Page 4 - Data List';
  rows: any[] = [];
  modalRef?: BsModalRef;
  selectedRow: any = null;
  editFormData = { title: '', subtitle: '' };
  rowToDelete: any = null;

  constructor(private modalService: BsModalService) {
    console.log('Page4Component constructor called');
  }

  ngOnInit() {
    // Generate sample data
    this.rows = [
      {
        id: 1,
        title: 'Introduction to Angular',
        subtitle: 'Learn the basics of Angular framework',
        image: 'https://picsum.photos/seed/1/80/80'
      },
      {
        id: 2,
        title: 'TypeScript Fundamentals',
        subtitle: 'Master TypeScript for better development',
        image: 'https://picsum.photos/seed/2/80/80'
      },
      {
        id: 3,
        title: 'Component Architecture',
        subtitle: 'Building scalable component structures',
        image: 'https://picsum.photos/seed/3/80/80'
      },
      {
        id: 4,
        title: 'State Management',
        subtitle: 'Managing application state effectively',
        image: 'https://picsum.photos/seed/4/80/80'
      },
      {
        id: 5,
        title: 'Routing and Navigation',
        subtitle: 'Implementing navigation in Angular apps',
        image: 'https://picsum.photos/seed/5/80/80'
      },
      {
        id: 6,
        title: 'HTTP and Services',
        subtitle: 'Working with APIs and backend services',
        image: 'https://picsum.photos/seed/6/80/80'
      },
      {
        id: 7,
        title: 'Forms and Validation',
        subtitle: 'Creating reactive and template-driven forms',
        image: 'https://picsum.photos/seed/7/80/80'
      },
      {
        id: 8,
        title: 'Performance Optimization',
        subtitle: 'Techniques to improve app performance',
        image: 'https://picsum.photos/seed/8/80/80'
      },
      {
        id: 9,
        title: 'Testing Strategies',
        subtitle: 'Unit and integration testing in Angular',
        image: 'https://picsum.photos/seed/9/80/80'
      },
      {
        id: 10,
        title: 'Deployment Best Practices',
        subtitle: 'Deploying Angular applications to production',
        image: 'https://picsum.photos/seed/10/80/80'
      },
      {
        id: 11,
        title: 'Angular Material Design',
        subtitle: 'Implementing Material Design in Angular',
        image: 'https://picsum.photos/seed/11/80/80'
      },
      {
        id: 12,
        title: 'RxJS Operators',
        subtitle: 'Mastering reactive programming with RxJS',
        image: 'https://picsum.photos/seed/12/80/80'
      },
      {
        id: 13,
        title: 'Dependency Injection',
        subtitle: 'Understanding Angular\'s DI system',
        image: 'https://picsum.photos/seed/13/80/80'
      },
      {
        id: 14,
        title: 'Lazy Loading Modules',
        subtitle: 'Optimizing bundle size with lazy loading',
        image: 'https://picsum.photos/seed/14/80/80'
      },
      {
        id: 15,
        title: 'Angular CLI Commands',
        subtitle: 'Boost productivity with CLI tools',
        image: 'https://picsum.photos/seed/15/80/80'
      }
    ];
  }

  onTitleClick(row: any, template: TemplateRef<any>) {
    this.selectedRow = row;
    this.editFormData = { title: row.title, subtitle: row.subtitle };
    this.modalRef = this.modalService.show(template, { class: 'modal-md' });
  }

  closeModal() {
    this.modalRef?.hide();
  }

  onSave() {
    if (this.selectedRow) {
      this.selectedRow.title = this.editFormData.title;
      this.selectedRow.subtitle = this.editFormData.subtitle;
      this.rows = [...this.rows];
    }
    this.closeModal();
  }

  onDelete(row: any, template: TemplateRef<any>) {
    this.rowToDelete = row;
    this.modalRef = this.modalService.show(template, { class: 'modal-sm' });
  }

  confirmDelete() {
    if (this.rowToDelete) {
      this.rows = this.rows.filter(r => r.id !== this.rowToDelete.id);
      this.rowToDelete = null;
    }
    this.closeModal();
  }
}