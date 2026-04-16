import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, catchError, finalize, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { LoaderService } from '../../services/loader-service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private loader: LoaderService,
    private auth: AuthService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    this.loader.show();

    const token = this.auth.getToken();

    if (token && this.isTokenExpired(token)) {
      this.auth.logout();
      this.router.navigate(['/home']);
      this.loader.hide();
      return throwError(() => new Error('Token expired'));
    }

    let authReq = req;

    if (token) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {

        if (error.status === 401) {
          this.auth.logout();
          this.router.navigate(['/home']);
        }

        return throwError(() => error);
      }),
      finalize(() => {
        this.loader.hide();
      })
    );
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000; // convert to ms
      return Date.now() > expiry;
    } catch {
      return true;
    }
  }
}