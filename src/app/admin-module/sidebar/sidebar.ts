import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menuItems: { name: string; route: string; icon: SafeHtml }[] = [];

  constructor(private sanitizer: DomSanitizer) {
    this.menuItems = [
      {
        name: 'Cess',
        route: '/admin/cess',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#16a34a" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 3h16v2H4V3zm0 4h16v14H4V7zm2 2v10h12V9H6z"/>
          </svg>
        `)
      },
      {
        name: 'Surcharge',
        route: '/admin/surcharge',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#f59e0b" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#f59e0b" stroke-width="2" fill="#fde68a"/>
            <path d="M12 8v8M8 12h8" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
          </svg>
        `)
      },
      {
        name: 'Old Rebate',
        route: '/admin/old-rebate',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6c757d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/>
          <path d="M14 2v6h6"/>
          <line x1="8" y1="13" x2="16" y2="19"/>
          <circle cx="9" cy="17" r="1.5"/>
          <circle cx="15" cy="15" r="1.5"/>
        </svg>
        `)
      },
      {
        name: 'New Rebate',
        route: '/admin/rebate',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5fcf80" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z"/>
            <polyline points="9 13 12 10 15 13"/>
            <line x1="12" y1="10" x2="12" y2="16"/>
          </svg>
        `)
      },
      {
        name: 'Latest Update',
        route: '/admin/latest-update',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5fcf80" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/>
            <path d="M14 2v6h6"/>
            <path d="M12 17c2 0 3-1 3-3v-2c0-1.5.5-2.5 1.5-3.5A3.5 3.5 0 0 0 12 5a3.5 3.5 0 0 0-4.5 3.5C8.5 9.5 9 10.5 9 12v2c0 2 1 3 3 3z"/>
            <line x1="12" y1="17" x2="12" y2="19"/>
          </svg>
        `)
      },
      {
        name: 'Old Income Tax Slab',
        route: '/admin/old-slab',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#6b7280" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="16" height="16" rx="2" fill="#9ca3af"/>
            <line x1="4" y1="8" x2="20" y2="8" stroke="#6b7280" stroke-width="2"/>
            <line x1="4" y1="12" x2="20" y2="12" stroke="#6b7280" stroke-width="2"/>
            <line x1="4" y1="16" x2="20" y2="16" stroke="#6b7280" stroke-width="2"/>
          </svg>
        `)
      },
      {
        name: 'New Income Tax Slab',
        route: '/admin/new-slab',
        icon: this.sanitizer.bypassSecurityTrustHtml(`
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#10b981" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="18" height="18" fill="#d1fae5"/>
            <path d="M6 18v-6h3v6h3v-8h3v8h3" stroke="#059669" stroke-width="2" fill="none"/>
          </svg>
        `)
      }
    ];
  }


}
