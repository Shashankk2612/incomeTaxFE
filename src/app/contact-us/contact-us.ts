import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-contact-us',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs implements OnInit {
  loading = false;
  successMsg = '';
  apiError = '';
  contactForm!: FormGroup
  constructor(private fb: FormBuilder, private authService: AuthService) { }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ]],
      query: ['', Validators.required]
    });
  }


  get f() {
    return this.contactForm.controls;
  }

  submit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.apiError = '';
    this.successMsg = '';

    this.authService.contactUs(this.contactForm.value)
      .subscribe({
        next: (res) => {

          this.loading = false;

          // success message from API if available
          this.successMsg = res?.message || 'Your query has been sent successfully!';

          // reset form
          this.contactForm.reset();
          this.contactForm.markAsPristine();
          this.contactForm.markAsUntouched();

        },

        error: (err) => {

          this.loading = false;

          // Validation errors from backend
          if (err?.error?.errors?.length) {
            this.apiError = err.error.errors[0].msg;
            return;
          }

          // Rate limit error
          if (err?.status === 429) {
            this.apiError = 'Too many requests. Please try again later.';
            return;
          }

          // Server error message
          if (err?.error?.message) {
            this.apiError = err.error.message;
            return;
          }

          // Fallback error
          this.apiError = 'Something went wrong. Please try again.';
        }
      });
  }
}
