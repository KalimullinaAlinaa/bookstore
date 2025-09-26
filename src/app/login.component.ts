import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api.service';
import { AuthService } from './services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule], // ✅ добавили сюда
  template: `
    <div class="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 class="text-xl font-bold mb-4">Войти</h2>
      <input [(ngModel)]="username" placeholder="Логин" class="w-full p-2 border mb-2"/>
      <input [(ngModel)]="password" placeholder="Пароль" type="password" class="w-full p-2 border mb-2"/>
      <button (click)="login()" class="bg-blue-600 text-white px-4 py-2 rounded">Войти</button>
      <p *ngIf="error" class="text-red-500 mt-2">{{ error }}</p>
    </div>
  `,
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private api: ApiService, private auth: AuthService) {}

  login() {
    this.api.login({ username: this.username, password: this.password }).subscribe({
      next: (res: any) => {
        this.auth.setToken(res.token);
        location.reload();
      },
      error: (e) => this.error = e?.error?.message || 'Ошибка'
    });
  }
}
