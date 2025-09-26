import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'mybook_token';

  setToken(token: string) {
    localStorage.setItem(this.key, token);
  }
  getToken(): string | null {
    return localStorage.getItem(this.key);
  }
  isLoggedIn() {
    return !!this.getToken();
  }
  logout() {
    localStorage.removeItem(this.key);
  }
}
