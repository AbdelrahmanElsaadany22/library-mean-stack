import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Category, CategoryService } from '../../core/services/category/category-service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  categories = signal<Category[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading.set(true);
    this.error.set(null);

    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories.set(res.categories || []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
        this.error.set('Failed to load categories');
        this.isLoading.set(false);
      },
    });
  }

  viewCategory(slug: string) {
    // Navigate to books filtered by category
    this.router.navigate(['/books'], { queryParams: { category: slug } });
  }
}
