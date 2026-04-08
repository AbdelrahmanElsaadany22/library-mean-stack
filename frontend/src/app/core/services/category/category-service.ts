import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Category {
  _id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiUrl = 'http://localhost:3000/api/v1/Category';

  constructor(private http: HttpClient) {}

  // Get all categories
  getAllCategories(): Observable<{ categories: Category[] }> {
    return this.http.get<{ categories: Category[] }>(this.apiUrl);
  }

  // Get category by ID
  getCategoryById(id: string): Observable<{ category: Category }> {
    return this.http.get<{ category: Category }>(`${this.apiUrl}/${id}`);
  }

  // Get category by slug
  getCategoryBySlug(slug: string): Observable<{ category: Category }> {
    return this.http.get<{ category: Category }>(`${this.apiUrl}/slug/${slug}`);
  }

  // Create category (admin only)
  createCategory(category: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(this.apiUrl, category);
  }

  // Update category (admin only)
  updateCategory(id: string, category: Partial<Category>): Observable<Category> {
    return this.http.put<Category>(`${this.apiUrl}/${id}`, category);
  }

  // Delete category (admin only)
  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
