import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SigninInterface } from '../interfaces/signin-interface';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private loginUrl="http://localhost:3000/api/v1/Auth";
  constructor(private http:HttpClient){}
  login(data:SigninInterface){
    return this.http.post<{token: string}>(`${this.loginUrl}/signin`,data).pipe(
      tap((response: any) => {
        if (response?.token) {
          localStorage.setItem('token', response.token);
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
