import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login-component/login-component'
import { SignupComponent } from './features/auth/signup-component/signup-component';
import { authGuard } from './core/guards/auth-guard';
import { BooksComponent } from './component/books-component/books-component';
import { BookDetailsComponent } from './component/book-details/book-details';
import { CartComponent } from './component/cart/cart';
import { Categories } from './component/categories/categories';
import { Dashboard } from './features/dashboard/dashboard';
import { Profile } from './features/profile/profile';
import { Home } from './features/home/home';
import { LoansComponent } from './component/loans/loans';
import { Settings } from './features/settings/settings';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'home', component: Home },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'cart', component: CartComponent, canActivate: [authGuard] },
  { path: 'books', component: BooksComponent, canActivate: [authGuard] },
  { path: 'book/:id', component: BookDetailsComponent, canActivate: [authGuard] },
  { path: 'loans', component: LoansComponent, canActivate: [authGuard] },
  { path: 'settings', component: Settings, canActivate: [authGuard] },
  { path: 'categories', component: Categories },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
