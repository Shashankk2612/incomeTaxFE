import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-all-live-updates',
  imports: [],
  templateUrl: './all-live-updates.html',
  styleUrl: './all-live-updates.css',
})
export class AllLiveUpdates implements OnInit{
updates: any[] = [];

  gstUpdates: any[] = [];
  incomeTaxUpdates: any[] = [];

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // Replace this with API call later
    this.updates = [
      {
        id: 1,
        name: "Test 1",
        type: "GST",
        description: "just test&nbsp;<a href=\"https://www.google.com\" target=\"_blank\">https://www.google.com</a>"
      },
      {
        id: 2,
        name: "test 2",
        type: "Income Tax",
        description: "gerger"
      },
      {
        id: 3,
        name: "GST Changes",
        type: "GST",
        description: "<b>😀This is GST Test <i>with some styling <u>to test if everything is working fine.</u></i></b><div><span style=\"color: rgb(60, 97, 211);\">Colored text test</span></div>"
      }
    ];

    this.gstUpdates = this.updates.filter(u => u.type === 'GST');
    this.incomeTaxUpdates = this.updates.filter(u => u.type === 'Income Tax');
  }

  sanitize(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
