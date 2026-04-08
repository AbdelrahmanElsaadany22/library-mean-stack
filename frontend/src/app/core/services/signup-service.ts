import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignupInterface } from '../interfaces/signup-interface';

@Injectable({
  providedIn: 'root',
})
export class SignupService {
  private signupUrl="http://localhost:3000/api/v1/Auth"
  constructor(private http:HttpClient){}
  signup(data:SignupInterface){
   return this.http.post(`${this.signupUrl}/signup`,data)
  }

}
