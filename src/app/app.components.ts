import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './services/api.service';
import { AuthService } from './services/auth.service';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',   // убедись, что файл реально есть (src/app/app.html)  
  imports: [CommonModule,RouterOutlet, FormsModule],
})
export class AppComponent implements OnInit {
  books: any[] = [];

  constructor(
    private api: ApiService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.api.getBooks().subscribe((b: any) => this.books = b);
  }

  addToCart(book: any) {
    const token = this.auth.getToken();
    if (!token) { 
      alert('Войдите в систему'); 
      return; 
    }
    this.api.addToCart(book.id).subscribe(() => alert('Добавлено'));
  }
}
