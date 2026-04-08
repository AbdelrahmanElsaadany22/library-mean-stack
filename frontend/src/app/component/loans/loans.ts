import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoanService, Loan } from '../../core/services/loan/loan-service';
import { BookService } from '../../core/services/book/book-service';
import { BookInterface } from '../../core/interfaces/book/book-interface';
import { LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-loans',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loans.html',
  styleUrls: ['./loans.css'],
})
export class LoansComponent implements OnInit {
  constructor(
    private loanService: LoanService,
    private bookService: BookService,
    public languageService: LanguageService
  ) {}

  // User loans
  loans = signal<any[]>([]);
  isLoadingLoans = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');

  // Borrow form
  showBorrowForm = signal<boolean>(false);
  availableBooks = signal<BookInterface[]>([]);
  isLoadingBooks = signal<boolean>(false);

  selectedBookId = signal<string>('');
  dueDate = signal<string>('');
  borrowError = signal<string>('');
  isSubmitting = signal<boolean>(false);

  ngOnInit() {
    this.loadUserLoans();
  }

  loadUserLoans() {
    this.isLoadingLoans.set(true);
    this.errorMessage.set('');

    this.loanService.getUserLoans().subscribe({
      next: (res: any) => {
        const loans = res.loans || [];
        this.loans.set(loans);
        this.isLoadingLoans.set(false);
        console.log('Loans loaded:', loans);
      },
      error: (err) => {
        console.error('Error loading loans:', err);
        this.errorMessage.set(this.t('loans.failedLoad'));
        this.loans.set([]);
        this.isLoadingLoans.set(false);
      }
    });
  }

  toggleBorrowForm() {
    this.showBorrowForm.update((val) => !val);
    if (this.showBorrowForm()) {
      this.loadAvailableBooks();
    }
  }

  loadAvailableBooks() {
    this.isLoadingBooks.set(true);

    this.bookService.getAllBooks().subscribe({
      next: (res: any) => {
        const books = res.books || res || [];
        this.availableBooks.set(Array.isArray(books) ? books : []);
        this.isLoadingBooks.set(false);
      },
      error: (err) => {
        console.error('Error loading books:', err);
        this.borrowError.set(this.t('loans.failedLoadBooks'));
        this.isLoadingBooks.set(false);
      }
    });
  }

  borrowBook() {
    this.borrowError.set('');

    if (!this.selectedBookId()) {
      this.borrowError.set(this.t('loans.selectBookError'));
      return;
    }

    if (!this.dueDate()) {
      this.borrowError.set(this.t('loans.setDueDateError'));
      return;
    }

    this.isSubmitting.set(true);

    const dueDateObj = new Date(this.dueDate());

    this.loanService.borrowBook(this.selectedBookId(), dueDateObj).subscribe({
      next: (res: any) => {
        this.successMessage.set(`✅ ${this.t('loans.borrowSuccess')}`);
        this.isSubmitting.set(false);
        this.selectedBookId.set('');
        this.dueDate.set('');
        this.showBorrowForm.set(false);

        // Reload loans
        setTimeout(() => {
          this.loadUserLoans();
          this.successMessage.set('');
        }, 2000);
      },
      error: (err) => {
        console.error('Error borrowing book:', err);
        this.borrowError.set(err?.error?.message || this.t('loans.borrowFailed'));
        this.isSubmitting.set(false);
      }
    });
  }

  returnBook(loanId: string) {
    if (!confirm(this.t('loans.returnConfirm'))) {
      return;
    }

    this.loanService.returnBook(loanId).subscribe({
      next: (res: any) => {
        this.successMessage.set(`✅ ${this.t('loans.returnSuccess')}`);
        setTimeout(() => {
          this.loadUserLoans();
          this.successMessage.set('');
        }, 2000);
      },
      error: (err) => {
        console.error('Error returning book:', err);
        this.errorMessage.set(this.t('loans.returnFailed'));
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'overdue':
        return 'status-overdue';
      case 'returned':
        return 'status-returned';
      default:
        return '';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'active':
        return `✅ ${this.t('loans.statusActive')}`;
      case 'overdue':
        return `⚠️ ${this.t('loans.statusOverdue')}`;
      case 'returned':
        return `✔️ ${this.t('loans.statusReturned')}`;
      default:
        return status;
    }
  }

  formatDate(date: string | Date): string {
    if (!date) return this.t('loans.na');
    const d = new Date(date);
    const locale = this.languageService.currentLanguage() === 'ar' ? 'ar-EG' : 'en-US';
    return d.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
