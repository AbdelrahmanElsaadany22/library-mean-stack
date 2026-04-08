import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AddReviewPayload, DeleteReviewPayload, ReviewInterface } from '../../interfaces/review/review-interface';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private apiUrl = 'http://localhost:3000/api/v1/Review';

  constructor(private http: HttpClient) {}

  getReviews(bookName: string): Observable<{ reviews: ReviewInterface[] }> {
    return this.http.get<{ reviews: ReviewInterface[] }>(this.apiUrl, {
      params: { name: bookName },
    });
  }

  addReview(payload: AddReviewPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(this.apiUrl, payload);
  }

  deleteReview(payload: DeleteReviewPayload): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(this.apiUrl, { body: payload });
  }
}
