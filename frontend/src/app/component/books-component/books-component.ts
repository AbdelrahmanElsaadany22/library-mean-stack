import { Component, OnInit, signal } from '@angular/core';
import { BookInterface } from '../../core/interfaces/book/book-interface';
import { BookService } from '../../core/services/book/book-service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart/cart-service';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-books-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './books-component.html',
  styleUrls: ['./books-component.css'],
})
export class BooksComponent implements OnInit {
  constructor(
    private bookService: BookService,
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router,
    public languageService: LanguageService
  ) {}

  totalBooks = 0;
  isLoading = true;
  errorMessage = '';
  selectedCategory = '';
  searchTerm = '';

  books = signal<BookInterface[]>([]);
  allBooks = signal<BookInterface[]>([]);
  cartMessage = signal<string>('');
  failedImageUrls = signal<Set<string>>(new Set());

  ngOnInit() {
    // Listen to query params for category and search filters
    this.route.queryParams.subscribe((params) => {
      this.selectedCategory = params['category'] || '';
      this.searchTerm = (params['search'] || '').toString().trim().toLowerCase();
      this.loadBooks();
    });

    this.cartService.loadCart();
  }

  private loadBooks() {
    this.isLoading = true;
    this.errorMessage = '';
    this.failedImageUrls.set(new Set());

    const loadObservable = this.selectedCategory
      ? this.bookService.getBooksByCategory(this.selectedCategory)
      : this.bookService.getAllBooks();

    loadObservable.subscribe({
      next: (res: any) => {
        const data = res.books ?? res;

        // Validate that data is an array
        if (Array.isArray(data)) {
          this.allBooks.set(data);
          this.applySearchFilter();
        } else {
          this.errorMessage = this.t('books.unableToLoad');
        }

        this.isLoading = false;
        console.log('Books loaded:', this.books().length);
      },
      error: (err) => {
        console.error('Error loading books:', err);
        this.errorMessage = this.t('books.failedToLoad');
        this.isLoading = false;
      }
    });
  }

  private applySearchFilter() {
    const sourceBooks = this.allBooks();

    if (!this.searchTerm) {
      this.books.set(sourceBooks);
      this.totalBooks = sourceBooks.length;
      return;
    }

    const filtered = sourceBooks.filter((book) => {
      const name = (book.name || '').toLowerCase();
      const author = (book.author || '').toLowerCase();
      return name.includes(this.searchTerm) || author.includes(this.searchTerm);
    });

    this.books.set(filtered);
    this.totalBooks = filtered.length;
  }

  addToCart(book: BookInterface) {
    this.cartService.addToCart(book._id || '', 1).subscribe({
      next: (res) => {
        console.log('Added to cart:', res);
        this.cartMessage.set(`✅ "${book.name}" ${this.t('books.addedToCart')}`);
        setTimeout(() => this.cartMessage.set(''), 3000);
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.cartMessage.set(`❌ ${this.t('books.failedAddToCart')}`);
        setTimeout(() => this.cartMessage.set(''), 3000);
      }
    });
  }

  viewBookDetails(bookId: string) {
    this.router.navigate(['/book', bookId]);
  }

  private normalizeImageUrl(imageUrl: string): string {
    const trimmed = (imageUrl || '').trim().replace(/\\/g, '/');
    if (!trimmed) return '';
    if (trimmed.startsWith('//')) return `http:${trimmed}`;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
      return trimmed;
    }
    return trimmed.startsWith('/') ? `http://localhost:3000${trimmed}` : `http://localhost:3000/${trimmed}`;
  }

  private collectImageCandidates(book: BookInterface): string[] {
    const b = book as unknown as Record<string, unknown>;

    const values: unknown[] = [b['images'], b['image'], b['coverImage'], b['cover'], b['thumbnail']];

    Object.entries(b).forEach(([key, value]) => {
      if (/image|cover|thumbnail/i.test(key)) {
        values.push(value);
      }
    });

    const candidates: string[] = [];

    const addCandidate = (value: unknown) => {
      if (!value) return;

      if (Array.isArray(value)) {
        value.forEach(addCandidate);
        return;
      }

      if (typeof value === 'string') {
        const stringValue = value.trim();
        if (!stringValue) return;

        if (stringValue.startsWith('[') && stringValue.endsWith(']')) {
          try {
            const parsed = JSON.parse(stringValue);
            addCandidate(parsed);
            return;
          } catch {
            // Keep treating it as a normal string candidate
          }
        }

        candidates.push(stringValue);
        return;
      }

      if (typeof value === 'object') {
        const objectValue = value as Record<string, unknown>;
        addCandidate(objectValue['url']);
        addCandidate(objectValue['secure_url']);
        addCandidate(objectValue['src']);
        addCandidate(objectValue['path']);
      }
    };

    values.forEach(addCandidate);
    return candidates
      .map((candidate) => this.normalizeImageUrl(candidate))
      .filter((candidate, index, arr) => !!candidate && arr.indexOf(candidate) === index);
  }

  getBookImageUrl(book: BookInterface): string {
    const candidates = this.collectImageCandidates(book);
    if (!candidates.length) return '';

    const failed = this.failedImageUrls();
    return candidates.find((url) => !failed.has(url)) || '';
  }

  hasBookImage(book: BookInterface): boolean {
    return !!this.getBookImageUrl(book);
  }

  onBookImageError(book: BookInterface, event: Event) {
    const target = event.target as HTMLImageElement | null;
    const failedUrl = target?.currentSrc || target?.src || this.getBookImageUrl(book);
    if (!failedUrl) return;

    const next = new Set(this.failedImageUrls());
    next.add(failedUrl);
    this.failedImageUrls.set(next);
  }

  t(key: string) {
    return this.languageService.t(key);
  }

}
