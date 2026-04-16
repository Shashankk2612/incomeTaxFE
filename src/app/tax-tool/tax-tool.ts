import { Component, ViewChild, ElementRef, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoaderService } from '../../services/loader-service';
import { TaxService } from '../../services/tax-service';

@Component({
  selector: 'app-tax-tool',
  imports: [FormsModule, CommonModule],
  templateUrl: './tax-tool.html',
  styleUrl: './tax-tool.css',
})
export class TaxTool {

  @ViewChild('resultSection') resultSection!: ElementRef;

  formData = {
    totalIncome: 0,
    oldAllowances: 0,
    viaDeductions: 0
  };

  result: any = {};
  showResult = false;
  loading = false;

  animatedOldTax = 0;
  animatedNewTax = 0;
  animatedDifference = 0;

  taxDifference = 0;
  betterRegime = '';

  constructor(
    private TaxService: TaxService,
    private cdRef: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  calculateTax() {

    this.loading = true;
    this.showResult = false;

    const payload = {
      currentIncome: this.formData.totalIncome,
      oldRegimeIncome:
        this.formData.totalIncome -
        this.formData.oldAllowances -
        this.formData.viaDeductions
    };

    this.TaxService.calculateTax(payload).subscribe({
      next: (res: any) => {

        this.result = {
          oldTax: res.oldRegime.tax,
          newTax: res.newRegime.tax
        };

        this.loading = false;
        this.showResult = true;

        this.processResults();

        // Force DOM update
        this.cdRef.detectChanges();

        // Scroll AFTER DOM render
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (this.resultSection?.nativeElement) {
              this.resultSection.nativeElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
          });
        });
      },

      error: (err) => {
        this.loading = false;
        console.error(err);
      }
    });
  }

  processResults() {

    if (this.result.oldTax < this.result.newTax) {
      this.taxDifference = this.result.newTax - this.result.oldTax;
      this.betterRegime = 'Old Tax Regime';
    }
    else if (this.result.newTax < this.result.oldTax) {
      this.taxDifference = this.result.oldTax - this.result.newTax;
      this.betterRegime = 'New Tax Regime';
    }
    else {
      this.taxDifference = 0;
      this.betterRegime = '';
    }

    this.animateValue(this.result.oldTax, value => {
      this.animatedOldTax = value;
    });

    this.animateValue(this.result.newTax, value => {
      this.animatedNewTax = value;
    });

    this.animateValue(this.taxDifference, value => {
      this.animatedDifference = value;
    });

    if (this.taxDifference > 50000) {
      this.launchConfetti();
    }
  }

  animateValue(target: number, setter: (value: number) => void) {

    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {

      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(target * progress);

      setter(value);
      this.cdRef.detectChanges();

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }

  launchConfetti() {

    const duration = 2000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {

      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor =
        ['#2563eb', '#10b981', '#f59e0b'][Math.floor(Math.random() * 3)];

      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);

      if (Date.now() > end) {
        clearInterval(interval);
      }

    }, 100);
  }
}