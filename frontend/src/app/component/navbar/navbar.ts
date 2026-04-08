import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart/cart-service';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  showUserMenu = false;
  searchTerm = '';

  constructor(
    private router: Router,
    public cart_service: CartService,
    public languageService: LanguageService
  ) {}

  ngOnInit() {
    this.cart_service.loadCart();
  }

  cartclick() {
    this.router.navigate(['/cart']);
  }

  openUserMenu() {
    this.showUserMenu = true;
  }

  closeUserMenu() {
    this.showUserMenu = false;
  }

  logout() {
    // Handle logout logic here
    this.showUserMenu = false;
    // Example: clear auth token, navigate to login
    console.log('User logged out');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  searchBooks(rawQuery: string) {
    const query = rawQuery.trim();
    this.router.navigate(['/books'], {
      queryParams: query ? { search: query } : {},
    });
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
