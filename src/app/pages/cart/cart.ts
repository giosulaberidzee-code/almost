import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from 'src/app/core/services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  cartItems: any[] = [];
  total = 0;
  loading = false;
  message = '';

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (resp: any) => {
        this.cartItems = resp.data?.items || resp.items || [];
        this.calculateTotal();
      },
      error: (err) => console.error(err)
    });
  }

  calculateTotal() {
    this.total = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId).subscribe({
      next: () => this.loadCart(),
      error: (err) => console.error(err)
    });
  }

  checkout() {
    this.loading = true;
    this.cartService.checkout().subscribe({
      next: () => {
        this.message = 'Order placed successfully!';
        this.cartItems = [];
        this.total = 0;
        this.loading = false;
      },
      error: (err) => {
        this.message = 'Checkout failed. Please try again.';
        this.loading = false;
      }
    });
  }
}