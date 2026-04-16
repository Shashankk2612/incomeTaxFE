import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
openLink(url: string) {
  window.open(url, '_blank');
}

openWhatsapp() {
  const phone = '7042713032'; // replace with your number
  const message = 'Hello, I have a query regarding CA courses.';
  const encoded = encodeURIComponent(message);

  const url = `https://wa.me/${phone}?text=${encoded}`;
  window.open(url, '_blank');
}
}
