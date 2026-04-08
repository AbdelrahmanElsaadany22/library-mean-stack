import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  age: number;
  address: string;
  interests: string[];
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api/v1/User';

  constructor(private http: HttpClient) {}

  getCurrentUser(): Observable<{ user: UserProfile }> {
    return this.http.get<{ user: UserProfile }>(`${this.apiUrl}/me`);
  }
}
