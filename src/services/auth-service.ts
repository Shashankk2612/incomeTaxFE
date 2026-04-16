import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { environment } from '../environment/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http: HttpClient) { }
  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }

  login(loginForm: FormGroup) {
    return this.http.post<any>(environment.API_URL + '/login', loginForm.value)
  }

  contactUs(payload: any) {
    return this.http.post<any>(environment.API_URL + '/contactUs', payload)

  }
}
