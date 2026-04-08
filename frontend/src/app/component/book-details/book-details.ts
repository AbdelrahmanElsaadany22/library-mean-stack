import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookInterface } from '../../core/interfaces/book/book-interface';
import { BookService } from '../../core/services/book/book-service';
import { CartService } from '../../core/services/cart/cart-service';
import { LanguageService } from '../../core/services/language/language-service';
import { ReviewInterface } from '../../core/interfaces/review/review-interface';
import { ReviewService } from '../../core/services/review/review-service';
import { UserService } from '../../core/services/user/user-service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css'],
})
export class BookDetailsComponent implements OnInit {
  book = signal<BookInterface | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  quantity = signal<number>(1);
  reviews = signal<ReviewInterface[]>([]);
  isLoadingReviews = signal<boolean>(false);
  reviewsErrorMessage = signal<string>('');
  reviewSuccessMessage = signal<string>('');
  isSubmittingReview = signal<boolean>(false);
  reviewRating = signal<number>(5);
  reviewComment = signal<string>('');
  currentUserEmail = signal<string>('');
  readonly ratingOptions = [1, 2, 3, 4, 5];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private cartService: CartService,
    private reviewService: ReviewService,
    private userService: UserService,
    public languageService: LanguageService
  ) {}

  ngOnInit() {
    this.loadCurrentUser();
    this.route.params.subscribe((params) => {
      const bookId = params['id'];
      if (bookId) {
        this.loadBookDetails(bookId);
      }
    });
  }

  private loadBookDetails(bookId: string) {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.bookService.getBookById(bookId).subscribe({
      next: (res: any) => {
        const book = res.book || res;
        this.book.set(book);
        this.loadReviews(book?.name || '');
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading book details:', err);
        this.errorMessage.set(this.t('bookDetails.failedLoad'));
        this.isLoading.set(false);
      }
    });
  }

  private loadCurrentUser() {
    this.userService.getCurrentUser().subscribe({
      next: (res) => {
        this.currentUserEmail.set((res?.user?.email || '').toLowerCase());
      },
      error: () => {
        this.currentUserEmail.set('');
      },
    });
  }

  private loadReviews(bookName: string) {
    if (!bookName) {
      this.reviews.set([]);
      return;
    }

    this.isLoadingReviews.set(true);
    this.reviewsErrorMessage.set('');

    this.reviewService.getReviews(bookName).subscribe({
      next: (res: any) => {
        const reviews = Array.isArray(res?.reviews) ? res.reviews : [];
        const sorted = reviews.sort((a: ReviewInterface, b: ReviewInterface) => {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        this.reviews.set(sorted);
        this.isLoadingReviews.set(false);
      },
      error: (err) => {
        console.error('Error loading reviews:', err);
        this.reviews.set([]);
        this.reviewsErrorMessage.set(this.t('reviews.failedLoad'));
        this.isLoadingReviews.set(false);
      },
    });
  }

  increaseQuantity() {
    const currentQty = this.quantity();
    const availableQty = this.book()?.quantity || 0;
    if (currentQty < availableQty) {
      this.quantity.set(currentQty + 1);
    }
  }

  decreaseQuantity() {
    const currentQty = this.quantity();
    if (currentQty > 1) {
      this.quantity.set(currentQty - 1);
    }
  }

  addToCart() {
    const book = this.book();
    if (!book || !book._id) {
      this.errorMessage.set(this.t('bookDetails.missingInfo'));
      return;
    }

    this.cartService.addToCart(book._id, this.quantity()).subscribe({
      next: () => {
        this.successMessage.set(`✅ "${book.name}" ${this.t('bookDetails.addedToCart')}`);
        this.quantity.set(1);
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.errorMessage.set(this.t('bookDetails.failedAddToCart'));
      }
    });
  }

  goBack() {
    this.router.navigate(['/books']);
  }

  onReviewRatingChange(event: Event) {
    const value = Number((event.target as HTMLSelectElement)?.value || 5);
    this.reviewRating.set(Math.min(5, Math.max(1, value)));
  }

  onReviewCommentChange(event: Event) {
    const value = (event.target as HTMLTextAreaElement)?.value || '';
    this.reviewComment.set(value);
  }

  submitReview() {
    const book = this.book();
    const userEmail = this.currentUserEmail();
    const comment = this.reviewComment().trim();

    if (!book?.name) {
      this.reviewsErrorMessage.set(this.t('reviews.bookMissing'));
      return;
    }

    if (!userEmail) {
      this.reviewsErrorMessage.set(this.t('reviews.userMissing'));
      return;
    }

    if (!comment) {
      this.reviewsErrorMessage.set(this.t('reviews.commentRequired'));
      return;
    }

    this.isSubmittingReview.set(true);
    this.reviewSuccessMessage.set('');
    this.reviewsErrorMessage.set('');

    this.reviewService
      .addReview({
        bookName: book.name,
        userEmail,
        rating: this.reviewRating(),
        comment,
      })
      .subscribe({
        next: () => {
          this.reviewSuccessMessage.set(this.t('reviews.addedSuccess'));
          this.reviewComment.set('');
          this.reviewRating.set(5);
          this.loadReviews(book.name);
          this.isSubmittingReview.set(false);
        },
        error: (err) => {
          console.error('Error adding review:', err);
          this.reviewsErrorMessage.set(err?.error?.message || this.t('reviews.addFailed'));
          this.isSubmittingReview.set(false);
        },
      });
  }

  deleteMyReview(review: ReviewInterface) {
    const book = this.book();
    const userEmail = this.currentUserEmail();

    if (!book?.name || !userEmail) {
      this.reviewsErrorMessage.set(this.t('reviews.userMissing'));
      return;
    }

    if (!this.canDeleteReview(review)) {
      return;
    }

    if (!confirm(this.t('reviews.deleteConfirm'))) {
      return;
    }

    this.isSubmittingReview.set(true);
    this.reviewSuccessMessage.set('');
    this.reviewsErrorMessage.set('');

    this.reviewService
      .deleteReview({
        bookName: book.name,
        userEmail,
      })
      .subscribe({
        next: () => {
          this.reviewSuccessMessage.set(this.t('reviews.deletedSuccess'));
          this.loadReviews(book.name);
          this.isSubmittingReview.set(false);
        },
        error: (err) => {
          console.error('Error deleting review:', err);
          this.reviewsErrorMessage.set(err?.error?.message || this.t('reviews.deleteFailed'));
          this.isSubmittingReview.set(false);
        },
      });
  }

  canDeleteReview(review: ReviewInterface): boolean {
    const current = this.currentUserEmail();
    return !!current && (review.userEmail || '').toLowerCase() === current;
  }

  getAverageRating(): number {
    const allReviews = this.reviews();
    if (!allReviews.length) return 0;
    const sum = allReviews.reduce((acc, review) => acc + Number(review.rating || 0), 0);
    return Math.round((sum / allReviews.length) * 10) / 10;
  }

  formatReviewDate(date: string | Date) {
    if (!date) return this.t('reviews.notAvailable');
    const d = new Date(date);
    const locale = this.languageService.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US';
    return d.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  formatPublishedDate(date: string | Date) {
    if (!date) return this.t('bookDetails.notAvailable');
    const d = new Date(date);
    const locale = this.languageService.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US';
    return d.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
