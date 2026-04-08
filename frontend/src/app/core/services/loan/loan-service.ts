import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Loan {
  _id: string;
  userId: string;
  bookId: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt?: string;
  status: 'active' | 'overdue' | 'returned';
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class LoanService {
  private apiUrl = 'http://localhost:3000/api/v1/Loan';

  constructor(private http: HttpClient) {}

  // Get user's loans
  getUserLoans(userId?: string): Observable<{ loans: Loan[] }> {
    if (userId) {
      return this.http.get<{ loans: Loan[] }>(`${this.apiUrl}/user/${userId}`);
    }

    return this.http.get<{ loans: Loan[] }>(`${this.apiUrl}/user`);
  }

  // Create a loan (borrow book)
  borrowBook(bookId: string, dueDate: Date): Observable<{ message: string; loan: Loan }> {
    return this.http.post<{ message: string; loan: Loan }>(this.apiUrl, {
      bookId,
      dueDate,
    });
  }

  // Return a book
  returnBook(loanId: string): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/${loanId}/return`, {});
  }

  // Get all overdue loans (admin)
  getOverdueLoans(): Observable<{ loans: Loan[] }> {
    return this.http.get<{ loans: Loan[] }>(`${this.apiUrl}/overdue`);
  }
}
