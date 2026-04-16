import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../services/admin-service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-cess',
  templateUrl: './cess.html',
  styleUrls: ['./cess.css'],
  standalone: false
})
export class Cess implements OnInit {
  cessList: Array<CessItem> = []
  actionIcons: any
  showEditDialog = false;
  selectedItem = { name: '', amount: 0, percentage: 0 };
  isEditMode = false;
  currentCessId = null
  showConfirmDialog = false;
  confirmMessage = '';

  constructor(private adminService: AdminService, private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    this.getCess();
    this.actionIcons = {
      edit: this.sanitizer.bypassSecurityTrustHtml(`
      <svg width="18" height="18" fill="#2563eb" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.502 1.94a.5.5 0 0 1 0 .706l-1.439 1.439-2.121-2.12L13.38.526a.5.5 0 0 1 .706 0l1.416 1.414zM1 13.5V16h2.5l7.433-7.433-2.121-2.121L1 13.5z"/>
      </svg>
    `),
      delete: this.sanitizer.bypassSecurityTrustHtml(`
      <svg width="18" height="18" fill="#dc2626" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.5 5.5a.5.5 0 0 1 .5-.5h.5v6h-.5a.5.5 0 0 1-.5-.5v-5zm3 0a.5.5 0 0 1 .5-.5h.5v6h-.5a.5.5 0 0 1-.5-.5v-5z"/>
        <path fill-rule="evenodd" d="M14.5 3H11V2a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v1H1.5a.5.5 0 0 0 0 1H2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4h.5a.5.5 0 0 0 0-1zM6 2h4v1H6V2zm8 12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4h10v10z"/>
      </svg>
    `)
    };
  }

  getCess() {
    this.adminService.getCessList().subscribe({
      next: (res: any) => {
        this.cessList = res
      },
      error: (err) => {

      }
    })
  }

  openCreate() {
    this.selectedItem = { name: '', amount: 0, percentage: 0 };
    this.isEditMode = false;
    this.showEditDialog = true;
  }

  openEdit(item: any) {
    this.currentCessId = item.id
    this.selectedItem = { ...item };
    this.isEditMode = true;
    this.showEditDialog = true;
  }

  saveCess(updatedItem: any) {
    if (!this.isEditMode) {
      this.adminService.addCess(updatedItem).subscribe({
        next: (res) => {
          this.getCess()
        },
        error: (err) => {

        }
      })
    } else {
      const payload = { ...updatedItem, id: this.currentCessId };
      this.adminService.updateCess(payload).subscribe({
        next: (res) => {
          this.getCess()
        },
        error: (err) => {

        }
      })
    }
    this.showEditDialog = false;
  }

  askDeleteConfirmation(item: any) {
    this.currentCessId = item.id
    this.askConfirmation(`Do you really want to delete this ${item.name}?`);
  }

  askConfirmation(message: string) {
    this.confirmMessage = message;
    this.showConfirmDialog = true;
  }

  onConfirm(result: boolean) {
    this.showConfirmDialog = false;
    if (result) {
      this.adminService.deleteCess(this.currentCessId).subscribe({
        next: (res) => {
          this.currentCessId = null;
          this.getCess()
        },
        error: (err) => { }
      })
    } else {
      this.currentCessId = null
    }
  }

}

interface CessItem {
  id: number;
  name: string;
  amount: number;
  percentage: number;
}