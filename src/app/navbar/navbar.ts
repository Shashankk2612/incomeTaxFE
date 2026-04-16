import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
@Component({
  selector: 'navbar',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  showLogin = false;
  loading = false;
  apiError = '';
  loginForm!: FormGroup;
  showLogout = false;

  constructor(private route: Router, private fb: FormBuilder, private authService: AuthService) { }

  isSticky = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const offset = window.pageYOffset || document.documentElement.scrollTop;
    this.isSticky = offset > 10; // adjust threshold if needed
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      password: ['', Validators.required]
    });

    this.route.events.subscribe((resp: any) => {
      const url = resp.url?.toString() ?? ''
      const activeElem = document.getElementsByClassName('active')
      for (let elem of activeElem) {
        elem.classList.remove('active')
      }

      if (url === '/' || url === '/home') {
        const elem = document.getElementById('home-link')
        const child = elem?.children[0]
        child?.classList.add('active')
      } else {
        const elem = document.getElementById(`${url?.split('/')[1]}-link`)
        const child = elem?.children[0]
        child?.classList.add('active')
      }

    })
  }

  openLogin() {
    this.showLogin = true;
    this.apiError = '';
    this.loginForm.reset();
  }

  closeLogin() {
    this.showLogin = false;
    this.loading = false;
  }

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.apiError = '';

    this.authService.login(this.loginForm).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token)
        this.loading = false;
        this.closeLogin();
      },
      error: (err) => {
        this.loading = false;
        this.apiError = err.error?.message || 'Invalid email or password';
      }
    });
  }

  logout() {
    this.authService.logout();
    this.showLogout = false
    this.route.navigate(['/home'])
    setTimeout(() => {
      window.location.reload();
    }, 300)
  }

  get isLoggedIn() {
    return localStorage.getItem('token') ?? null
  }

}
