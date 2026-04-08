import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppLanguage, LanguageService } from '../../core/services/language/language-service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  constructor(public languageService: LanguageService) {
    this.language.set(this.languageService.currentLanguage());
  }

  emailNotifications = signal<boolean>(true);
  dueDateReminders = signal<boolean>(true);
  newsletter = signal<boolean>(false);
  language = signal<AppLanguage>('en');
  saveMessage = signal<string>('');

  toggleEmailNotifications(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.emailNotifications.set(checked);
  }

  toggleDueDateReminders(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.dueDateReminders.set(checked);
  }

  toggleNewsletter(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.newsletter.set(checked);
  }

  changeLanguage(event: Event) {
    const value = (event.target as HTMLSelectElement).value as AppLanguage;
    this.language.set(value);
    this.languageService.setLanguage(value);
  }

  saveSettings() {
    this.saveMessage.set(this.t('settings.saved'));
    setTimeout(() => this.saveMessage.set(''), 2500);
  }

  t(key: string) {
    return this.languageService.t(key);
  }
}
