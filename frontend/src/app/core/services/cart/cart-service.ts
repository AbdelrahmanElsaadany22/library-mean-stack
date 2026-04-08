import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface CartItem {
  _id: string;
  bookId: string;
  bookName: string;
  price: number;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  _id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartResponse {
  message?: string;
  cart: Cart;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:3000/api/v1/Cart';

  // Signals for state management
  private _cart = signal<Cart | null>(null);
  cart = this._cart.asReadonly();

  totalItems = computed(() => this._cart()?.totalItems || this._cart()?.items?.length || 0);
  totalPrice = computed(() => this._cart()?.totalPrice || 0);

  // Get user's cart
  getCart(): Observable<{ cart: Cart }> {
    return this.http.get<{ cart: Cart }>(this.apiUrl).pipe(
      tap((res) => {
        this._cart.set(res.cart);
      })
    );
  }

  // Add book to cart
  addToCart(bookId: string, quantity: number = 1): Observable<CartResponse> {
    return this.http.post<CartResponse>(`${this.apiUrl}/add`, { bookId, quantity }).pipe(
      tap((res) => {
        if (res.cart) {
          this._cart.set(res.cart);
        }
      })
    );
  }

  // Update cart item quantity
  updateCartItem(bookId: string, quantity: number): Observable<CartResponse> {
    return this.http.put<CartResponse>(`${this.apiUrl}/update-quantity`, { bookId, quantity }).pipe(
      tap((res) => {
        if (res.cart) {
          this._cart.set(res.cart);
        }
      })
    );
  }

  // Remove item from cart
  removeFromCart(bookId: string): Observable<CartResponse> {
    return this.http.post<CartResponse>(`${this.apiUrl}/remove`, { bookId }).pipe(
      tap((res) => {
        if (res.cart) {
          this._cart.set(res.cart);
        }
      })
    );
  }

  // Clear cart
  clearCart(): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/clear`).pipe(
      tap(() => {
        this._cart.set(null);
      })
    );
  }

  // Load cart and update state
  loadCart() {
    this.getCart().subscribe({
      next: (res) => {
        this._cart.set(res.cart);
      },
      error: (err) => {
        console.error('Error loading cart:', err);
      },
    });
  }
}
