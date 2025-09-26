// api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

// затем использовать: this.http.get(url, this.headers())

const BASE = 'http://localhost:3001/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // auth
  register(data: { username: string; password: string }) {
    return this.http.post(`${BASE}/register`, data);
  }
  login(data: { username: string; password: string }) {
    return this.http.post<{ token: string, user: any }>(`${BASE}/login`, data);
  }

  // books
  getBooks() {
    return this.http.get(`${BASE}/books`);
  }

  // cart
  getCart() {
    return this.http.get(`${BASE}/cart`);
  }
  addToCart(bookId: number, qty = 1) {
    return this.http.post(`${BASE}/cart`, { bookId, qty });
  }
  removeCart(cartId: number) {
    return this.http.delete(`${BASE}/cart/${cartId}`);
  }

  // orders
  createOrder() {
    return this.http.post(`${BASE}/order`, {});
  }
  getOrders() {
    return this.http.get(`${BASE}/orders`);
  }
}
