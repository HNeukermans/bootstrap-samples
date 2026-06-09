import { Component, OnInit, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BsModalService, BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-page11',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxDatatableModule, ModalModule, NgSelectModule],
  providers: [BsModalService],
  templateUrl: './page11.component.html',
  styleUrls: ['./page11.component.css']
})
export class Page11Component implements OnInit {
  title = 'Page 11 - Data Grid';
  rows: any[] = [];
  filteredRows: any[] = [];
  modalRef?: BsModalRef;
  selectedRow: any = null;
  searchValue = '';
  editFormData = { name: '', email: '', department: '', role: '', status: '' };

  departments = ['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'];
  roles = ['Manager', 'Senior', 'Mid-level', 'Junior', 'Lead', 'Director', 'Intern'];
  statuses = ['Active', 'Inactive', 'On Leave'];

  constructor(private modalService: BsModalService) {}

  ngOnInit() {
    this.rows = [
      { id: 1,  name: 'Alice Johnson',   email: 'alice.johnson@example.com',   department: 'Engineering', role: 'Lead',      status: 'Active'   },
      { id: 2,  name: 'Bob Martinez',    email: 'bob.martinez@example.com',    department: 'Design',       role: 'Senior',    status: 'Active'   },
      { id: 3,  name: 'Carol White',     email: 'carol.white@example.com',     department: 'Marketing',    role: 'Manager',   status: 'Active'   },
      { id: 4,  name: 'David Lee',       email: 'david.lee@example.com',       department: 'Sales',        role: 'Mid-level', status: 'Inactive' },
      { id: 5,  name: 'Eva Brown',       email: 'eva.brown@example.com',       department: 'HR',           role: 'Director',  status: 'Active'   },
      { id: 6,  name: 'Frank Wilson',    email: 'frank.wilson@example.com',    department: 'Finance',      role: 'Senior',    status: 'On Leave' },
      { id: 7,  name: 'Grace Kim',       email: 'grace.kim@example.com',       department: 'Engineering',  role: 'Junior',    status: 'Active'   },
      { id: 8,  name: 'Henry Davis',     email: 'henry.davis@example.com',     department: 'Operations',   role: 'Manager',   status: 'Active'   },
      { id: 9,  name: 'Isla Thompson',   email: 'isla.thompson@example.com',   department: 'Design',       role: 'Mid-level', status: 'Active'   },
      { id: 10, name: 'Jack Robinson',   email: 'jack.robinson@example.com',   department: 'Sales',        role: 'Senior',    status: 'Inactive' },
      { id: 11, name: 'Karen Lewis',     email: 'karen.lewis@example.com',     department: 'Marketing',    role: 'Lead',      status: 'Active'   },
      { id: 12, name: 'Leo Walker',      email: 'leo.walker@example.com',      department: 'Engineering',  role: 'Senior',    status: 'Active'   },
      { id: 13, name: 'Mia Hall',        email: 'mia.hall@example.com',        department: 'HR',           role: 'Intern',    status: 'Active'   },
      { id: 14, name: 'Noah Allen',      email: 'noah.allen@example.com',      department: 'Finance',      role: 'Mid-level', status: 'On Leave' },
      { id: 15, name: 'Olivia Young',    email: 'olivia.young@example.com',    department: 'Operations',   role: 'Director',  status: 'Active'   },
      { id: 16, name: 'Paul Hernandez',  email: 'paul.hernandez@example.com',  department: 'Engineering',  role: 'Junior',    status: 'Active'   },
      { id: 17, name: 'Quinn Scott',     email: 'quinn.scott@example.com',     department: 'Design',       role: 'Lead',      status: 'Inactive' },
      { id: 18, name: 'Rachel Green',    email: 'rachel.green@example.com',    department: 'Sales',        role: 'Manager',   status: 'Active'   },
      { id: 19, name: 'Sam Adams',       email: 'sam.adams@example.com',       department: 'Marketing',    role: 'Senior',    status: 'Active'   },
      { id: 20, name: 'Tina Carter',     email: 'tina.carter@example.com',     department: 'Finance',      role: 'Junior',    status: 'Active'   },
    ];
    this.filteredRows = [...this.rows];
  }

  onSearch() {
    const val = this.searchValue.toLowerCase().trim();
    if (!val) {
      this.filteredRows = [...this.rows];
    } else {
      this.filteredRows = this.rows.filter(r =>
        r.name.toLowerCase().includes(val) ||
        r.email.toLowerCase().includes(val) ||
        r.department.toLowerCase().includes(val) ||
        r.role.toLowerCase().includes(val) ||
        r.status.toLowerCase().includes(val)
      );
    }
  }

  onEditClick(row: any, template: TemplateRef<any>) {
    this.selectedRow = row;
    this.editFormData = {
      name: row.name,
      email: row.email,
      department: row.department,
      role: row.role,
      status: row.status
    };
    this.modalRef = this.modalService.show(template, { class: 'modal-md' });
  }

  closeModal() {
    this.modalRef?.hide();
  }

  onSave(form: NgForm) {
    if (form.invalid) {
      form.form.markAllAsTouched();
      return;
    }
    if (this.selectedRow) {
      this.selectedRow.name = this.editFormData.name;
      this.selectedRow.email = this.editFormData.email;
      this.selectedRow.department = this.editFormData.department;
      this.selectedRow.role = this.editFormData.role;
      this.selectedRow.status = this.editFormData.status;
      this.rows = [...this.rows];
      this.onSearch();
    }
    this.closeModal();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Active':   return 'badge bg-success';
      case 'Inactive': return 'badge bg-secondary';
      case 'On Leave': return 'badge bg-warning text-dark';
      default:         return 'badge bg-light text-dark';
    }
  }
}
