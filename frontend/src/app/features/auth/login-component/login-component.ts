import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { SigninInterface } from '../../../core/interfaces/signin-interface';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent {
  constructor(private authService:Auth,private router:Router){
  }
form = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])
  });
  onSubmit(){
  if(this.form.valid){
    this.authService.login(this.form.value as SigninInterface).subscribe({
      next:(res:any)=>{
        console.log(res);
        localStorage.setItem('token',res.token)
        this.router.navigate(['/books'])
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
  else{
    console.log("no");
  }}

}
