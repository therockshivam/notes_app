import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'token';
  constructor(private http: HttpClient) {}

  login(email: string, password: string){
    return this.http.post<{token: string}>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(tap(res => localStorage.setItem(this.tokenKey, res.token)));
  }

  signup(email: string, password: string){
    return this.http.post<{token: string}>(`${environment.apiUrl}/auth/register`, { email, password })
      .pipe(tap(res => localStorage.setItem(this.tokenKey, res.token)));
  }

  logout(){ localStorage.removeItem(this.tokenKey); }
  get token(){ return localStorage.getItem(this.tokenKey); }
  get isLoggedIn(){ return !!this.token; }
}