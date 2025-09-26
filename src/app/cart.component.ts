import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';
import { AuthService } from './services/auth.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto p-6">
      <h2 class="text-2xl font-bold mb-4">🛒 В корзине</h2>

      <div *ngIf="items?.length; else empty">
        <div *ngFor="let it of items" class="flex justify-between items-center p-3 bg-white mb-2 rounded shadow">
          <div>
            <div class="font-semibold">{{ it.title }}</div>
            <div class="text-sm text-gray-500">{{ it.author }}</div>
            <div class="text-sm text-gray-700">Кол-во: {{ it.qty }}</div>
          </div>
          <div>
            <div class="font-bold">{{ it.price * it.qty | currency:'RUB':'symbol':'1.0-0' }}</div>
            <button (click)="remove(it.cart_id)" class="text-red-600 mt-2">Удалить</button>
          </div>
        </div>

        <div class="mt-4 flex justify-between items-center">
          <div class="font-bold text-xl">Итого: {{ total | currency:'RUB':'symbol':'1.0-0' }}</div>
          <button (click)="order()" class="bg-green-600 text-white px-4 py-2 rounded">
            Оформить заказ
          </button>
        </div>
      </div>

      <ng-template #empty><p>Корзина пуста</p></ng-template>
    </div>
  `
})
export class CartComponent implements OnInit {
  items: any[] = [];

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit() { 
    this.load(); 
  }

  load() {
    this.api.getCart().subscribe({
      next: (res: any) => this.items = res,
      error: () => alert('Ошибка при загрузке корзины')
    });
  }

  remove(cartId: number) {
    if (confirm('Удалить товар из корзины?')) {
      this.api.removeCart(cartId).subscribe({
        next: () => this.load(),
        error: () => alert('Ошибка при удалении товара')
      });
    }
  }

  order() {
    this.api.createOrder().subscribe({
      next: () => {
        alert('Заказ оформлен');
        this.load();
      },
      error: () => alert('Ошибка при оформлении заказа')
    });
  }

  get total() {
    return this.items.reduce((sum, it) => sum + it.price * it.qty, 0);
  }
}
