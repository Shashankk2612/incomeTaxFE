import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { AdminService } from '../../../../services/admin-service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';


@Component({
  selector: 'app-create-latest-update',
  standalone: false,
  templateUrl: './create-latest-update.html',
  styleUrl: './create-latest-update.css',
})
export class CreateLatestUpdate implements OnInit {
  nameFocused = false;
  form!: FormGroup
  description: string = ''
  currentId: string = ''

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      type: ['GST'],
      description: ['', Validators.required]
    });

    this.currentId = this.route.snapshot.params['id'] ?? undefined
    if (this.currentId) {
      this.getLatestUpdate()
    }
  }

  getLatestUpdate() {
    this.adminService.getLatestUpdateById(this.currentId).subscribe({
      next: (res: any) => {
        this.description = res.description
        this.form.patchValue({
          name: res.name,
          description: res.description
        })
      },
      error: (err) => { }
    })
  }

  get f() {
    return this.form.controls;
  }

  save() {
    if (this.form.invalid) return;
    this.adminService.addLatestUpdate(this.form.value).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message, '');
        this.router.navigate(['/admin/latest-update'])
      },
      error: (err) => {
        this.toastr.error(err.error.message, '');
      }
    })
  }

  update() {
    if (this.form.invalid) return;
    const formValue = { ...this.form.value, id: this.currentId };

    this.adminService.updateLatestUpdate(formValue).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message, '');
      },
      error: (err) => {
        this.toastr.error(err.error.message, '');
      }
    })
  }

  descriptionData(data: string) {
    this.form.get('description')?.setValue(data)
    this.description = data
  }

  sanitize(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
