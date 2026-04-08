import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookInterface } from '../../interfaces/book/book-interface';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:3000/api/v1';

  // Get all books
  getAllBooks(): Observable<{ books: BookInterface[] }> {
    return this.http.get<{ books: BookInterface[] }>(`${this.apiUrl}/Book/Books`);
  }

  // Get a small public preview list for home page / guests
  getBooksPreview(limit: number = 6): Observable<{ books: BookInterface[] }> {
    return this.http.get<{ books: BookInterface[] }>(`${this.apiUrl}/Book/Preview`, {
      params: { limit: String(limit) },
    });
  }

  // Get book by ID
  getBookById(id: string): Observable<{ book: BookInterface }> {
    return this.http.get<{ book: BookInterface }>(`${this.apiUrl}/Book/${id}`);
  }

  // Get books by category
  getBooksByCategory(category: string): Observable<{ books: BookInterface[] }> {
    return this.http.get<{ books: BookInterface[] }>(`${this.apiUrl}/Book/Category`, { params: { category } });
  }

  // Create book (admin only)
  createBook(book: Partial<BookInterface>, images?: File[]): Observable<BookInterface> {
    const formData = new FormData();
    Object.keys(book).forEach(key => {
      formData.append(key, book[key as keyof typeof book] as any);
    });
    if (images) {
      images.forEach(image => {
        formData.append('images', image);
      });
    }
    return this.http.post<BookInterface>(`${this.apiUrl}/Book/Book`, formData);
  }

  // Update book (admin only)
  updateBook(id: string, book: Partial<BookInterface>, images?: File[]): Observable<BookInterface> {
    const formData = new FormData();
    Object.keys(book).forEach(key => {
      formData.append(key, book[key as keyof typeof book] as any);
    });
    if (images) {
      images.forEach(image => {
        formData.append('images', image);
      });
    }
    return this.http.put<BookInterface>(`${this.apiUrl}/Book/Book`, formData);
  }

  // Delete book (admin only)
  deleteBook(name: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Book/Book`, { body: { name } });
  }
}
