import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserProfile, UserService } from '../../core/services/user/user-service';
import { LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  user = signal<UserProfile | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');

  constructor(
    private userService: UserService,
    public languageService: LanguageService
  ) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.userService.getCurrentUser().subscribe({
      next: (res) => {
        this.user.set(res.user);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading profile:', err);
        this.errorMessage.set(err?.error?.message || this.t('profile.failedLoad'));
        this.isLoading.set(false);
      },
    });
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
