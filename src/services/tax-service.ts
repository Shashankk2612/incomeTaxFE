import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class TaxService {
  
  constructor(private http: HttpClient){}

  calculateTax(payload: any) {
    return this.http.post(environment.API_URL + '/calculateTax', payload)
  }
}
