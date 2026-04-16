import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { AdminService } from '../../services/admin-service';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-live-updates',
  imports: [CommonModule, RouterLink],
  templateUrl: './live-updates.html',
  styleUrl: './live-updates.css',
})
export class LiveUpdates implements OnInit {
  updates: any[] = [];

  currentSlide = 0;
  cardWidth = 100;
  @ViewChild('viewport') viewport!: ElementRef;
  constructor(
    private adminService: AdminService,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit() {
    this.getLatestUpdate();
  }

  getLatestUpdate() {
    this.adminService.getLatestUpdateList().subscribe({
      next: (res: any) => {
        this.updates = res;
        if (this.updates?.length > 1) {
          this.updateCardWidth();
          window.addEventListener('resize', () => this.updateCardWidth());
        }
      },
      error: (err) => {

      }
    })
  }

  updateCardWidth() {
    if (window.innerWidth >= 1200) {
      this.cardWidth = 25;
    } else if (window.innerWidth >= 992) {
      this.cardWidth = 33.3333;
    } else if (window.innerWidth >= 600) {
      this.cardWidth = 50;
    } else {
      this.cardWidth = 100;
    }
  }

next() {
  const width = this.viewport.nativeElement.offsetWidth;
  this.viewport.nativeElement.scrollBy({
    left: width,
    behavior: 'smooth'
  });
}

prev() {
  const width = this.viewport.nativeElement.offsetWidth;
  this.viewport.nativeElement.scrollBy({
    left: -width,
    behavior: 'smooth'
  });
}

  sanitize(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
