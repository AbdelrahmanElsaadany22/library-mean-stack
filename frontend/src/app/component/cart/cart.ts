import { Component, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService, Cart, CartItem } from '../../core/services/cart/cart-service';
import { LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent implements OnInit {
  // Signals
  cartItems = signal<CartItem[]>([]);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  subtotal = signal<number>(0);
  tax = signal<number>(0);
  total = signal<number>(0);

  constructor(
    private cartService: CartService,
    private router: Router,
    public languageService: LanguageService
  ) {
    // React to cart service changes
    effect(() => {
      const cart = this.cartService.cart();
      if (cart) {
        this.cartItems.set(cart.items || []);
        this.calculateTotals();
      }
    });
  }

  ngOnInit() {
    this.loadCart();
  }

  // Load cart from service
  loadCart() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.cartService.getCart().subscribe({
      next: (res: any) => {
        const cart = res.cart;
        if (cart && cart.items) {
          this.cartItems.set(cart.items);
          this.calculateTotals();
        } else {
          this.cartItems.set([]);
          this.calculateTotals();
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading cart:', err);
        this.errorMessage.set(this.t('cart.failedLoad'));
        this.isLoading.set(false);
      }
    });
  }

  // Calculate totals
  calculateTotals() {
    const items = this.cartItems();
    const calculatedSubtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const calculatedTax = calculatedSubtotal * 0.1; // 10% tax
    const calculatedTotal = calculatedSubtotal + calculatedTax;

    this.subtotal.set(calculatedSubtotal);
    this.tax.set(calculatedTax);
    this.total.set(calculatedTotal);
  }

  // Increase quantity
  increaseQuantity(item: CartItem) {
    const bookId = typeof item.bookId === 'string' ? item.bookId : (item.bookId as any)?._id;
    this.isLoading.set(true);
    this.cartService.updateCartItem(bookId, item.quantity + 1).subscribe({
      next: () => {
        this.successMessage.set(`✅ ${this.t('cart.quantityUpdated')}`);
        this.isLoading.set(false);
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (err) => {
        console.error('Error updating quantity:', err);
        this.errorMessage.set(this.t('cart.failedUpdateQuantity'));
        this.isLoading.set(false);
      }
    });
  }

  // Decrease quantity
  decreaseQuantity(item: CartItem) {
    if (item.quantity > 1) {
      const bookId = typeof item.bookId === 'string' ? item.bookId : (item.bookId as any)?._id;
      this.isLoading.set(true);
      this.cartService.updateCartItem(bookId, item.quantity - 1).subscribe({
        next: () => {
          this.successMessage.set(`✅ ${this.t('cart.quantityUpdated')}`);
          this.isLoading.set(false);
          setTimeout(() => this.successMessage.set(''), 3000);
        },
        error: (err) => {
          console.error('Error updating quantity:', err);
          this.errorMessage.set(this.t('cart.failedUpdateQuantity'));
          this.isLoading.set(false);
        }
      });
    }
  }

  // Remove item from cart
  removeItem(item: CartItem) {
    if (confirm(this.t('cart.confirmRemove'))) {
      const bookId = typeof item.bookId === 'string' ? item.bookId : (item.bookId as any)?._id;
      this.isLoading.set(true);
      this.cartService.removeFromCart(bookId).subscribe({
        next: () => {
          this.successMessage.set(`✅ ${this.t('cart.itemRemoved')}`);
          this.isLoading.set(false);
          setTimeout(() => this.successMessage.set(''), 3000);
        },
        error: (err) => {
          console.error('Error removing from cart:', err);
          this.errorMessage.set(this.t('cart.failedRemove'));
          this.isLoading.set(false);
        }
      });
    }
  }

  // Checkout
  checkout() {
    if (this.cartItems().length === 0) {
      alert(this.t('cart.emptyAlert'));
      return;
    }
    // TODO: Implement checkout logic
    alert(this.t('cart.proceedingAlert'));
    // this.router.navigate(['/checkout']);
  }

  // Continue shopping
  continueShopping() {
    this.router.navigate(['/books']);
  }

  // Clear cart
  clearCart() {
    if (confirm(this.t('cart.confirmClear'))) {
      this.isLoading.set(true);
      this.cartService.clearCart().subscribe({
        next: () => {
          this.cartItems.set([]);
          this.calculateTotals();
          this.successMessage.set(`✅ ${this.t('cart.cleared')}`);
          this.isLoading.set(false);
          setTimeout(() => this.successMessage.set(''), 3000);
        },
        error: (err) => {
          console.error('Error clearing cart:', err);
          this.errorMessage.set(this.t('cart.failedClear'));
          this.isLoading.set(false);
        }
      });
    }
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
