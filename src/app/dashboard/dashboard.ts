import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LiveUpdates } from '../live-updates/live-updates';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, LiveUpdates],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  currentCertIndex = 0;
  visibleCards = 3;
  totalCards = 9;
  selectedCert: string | null = null;

  ngOnInit() {
    this.updateVisibleCards();
    window.addEventListener('resize', () => this.updateVisibleCards());
  }

  updateVisibleCards() {
    const width = window.innerWidth;

    if (width < 576) this.visibleCards = 1;
    else if (width < 992) this.visibleCards = 2;
    else this.visibleCards = 3;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkSectionVisibility('about');
    this.checkSectionVisibility('why-us');
  }

  private checkSectionVisibility(id: string) {
    const section = document.getElementById(id);
    if (!section) return;

    const position = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      section.classList.add('show');
    }
  }

  nextCert() {
    if (this.currentCertIndex < this.totalCards - this.visibleCards) {
      this.currentCertIndex++;
    }
  }

  prevCert() {
    if (this.currentCertIndex > 0) {
      this.currentCertIndex--;
    }
  }

  openCert(id: number) {
    this.selectedCert = `assets/images/Certificate ${id}.png`;
  }

  closeCert() {
    this.selectedCert = null;
  }

}
