import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../core/services/book/book-service';
import { LanguageService } from '../../core/services/language/language-service';
import { of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

interface HomeFeaturedBook {
  _id?: string;
  name: string;
  author: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featuredBooks = signal<HomeFeaturedBook[]>([]);
  isLoadingFeatured = signal<boolean>(false);
  featuredError = signal<string>('');

  constructor(
    private bookService: BookService,
    public languageService: LanguageService
  ) {}

  ngOnInit() {
    this.loadFeaturedBooks();
  }

  private loadFeaturedBooks() {
    this.isLoadingFeatured.set(true);
    this.featuredError.set('');

    this.bookService
      .getBooksPreview(6)
      .pipe(
        map((res: any) => {
          const books = Array.isArray(res?.books) ? res.books : Array.isArray(res) ? res : [];
          return books
            .map((book: any) => ({
              _id: book?._id,
              name: (book?.name || '').trim(),
              author: (book?.author || '').trim(),
            }))
            .filter((book: HomeFeaturedBook) => !!book.name)
            .slice(0, 6);
        }),
        catchError(() => of(this.getFallbackFeaturedBooks()))
      )
      .subscribe({
        next: (books) => {
          this.featuredBooks.set(books.length ? books : this.getFallbackFeaturedBooks());
          this.featuredError.set('');
          this.isLoadingFeatured.set(false);
        },
        error: () => {
          // This should be unlikely after catchError; keep a final safe fallback.
          this.featuredBooks.set(this.getFallbackFeaturedBooks());
          this.featuredError.set('');
          this.isLoadingFeatured.set(false);
        },
      });
  }

  private getFallbackFeaturedBooks(): HomeFeaturedBook[] {
    return [
      { name: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
      { name: 'To Kill a Mockingbird', author: 'Harper Lee' },
      { name: '1984', author: 'George Orwell' },
      { name: 'Pride and Prejudice', author: 'Jane Austen' },
      { name: 'The Alchemist', author: 'Paulo Coelho' },
      { name: 'The Hobbit', author: 'J.R.R. Tolkien' },
    ];
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
