import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from 'src/app/core/services/product';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class MenuComponent {
  productArr: any[] = [];
  filteredProducts: any[] = [];
  pagedProducts: any[] = [];

  categories = [
    { id: 1, name: 'Desserts' },
    { id: 2, name: 'First Courses' },
    { id: 3, name: 'Main Courses' },
    { id: 4, name: 'Pizzas' },
    { id: 5, name: 'Side Dishes' },
    { id: 6, name: 'Appetizers' }
  ];

  search = '';
  selectedCategoryId: number | null = null;
  vegetarianOnly = false;
  spiciness = 0;
  minRating = 0;
  minPrice = 0;
  maxPrice = 500;

  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  constructor(private api: ProductService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProducts();
  }

loadProducts() {
  this.api.getProducts().subscribe({
    next: (resp: any) => {
      this.productArr = resp.data?.products || resp.products || [];
      this.filteredProducts = [...this.productArr];
      this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
      this.pagedProducts = this.filteredProducts.slice(0, this.pageSize);
      this.cdr.detectChanges();
    },
    error: () => {
      this.productArr = [
  { id: 1, name: 'Sfogliatelle', description: 'Flaky, shell-shaped pastries filled with sweet ricotta and candied citrus.', price: 8, rate: 2.7, spiciness: 0, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 2, name: 'Affogato', description: 'Vanilla gelato drowned in hot espresso.', price: 6.5, rate: 3.9, spiciness: 0, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400' },
  { id: 3, name: 'Cassata Siciliana', description: 'Elaborate Sicilian cake with ricotta, marzipan, candied fruit.', price: 11, rate: 5.0, spiciness: 0, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400' },
  { id: 4, name: 'Cannoli Siciliani', description: 'Crispy fried pastry tubes filled with sweetened ricotta cheese.', price: 8.5, rate: 1.1, spiciness: 0, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
  { id: 5, name: 'Gelato', description: 'Italian ice cream known for its dense, rich texture and intense flavors.', price: 6, rate: 1.2, spiciness: 0, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' },
  { id: 6, name: 'Torta Caprese', description: 'Rich, flourless chocolate and almond cake from the island of Capri.', price: 10, rate: 3.4, spiciness: 0, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400' },
  { id: 7, name: 'Crostata di Frutta', description: 'Sweet pastry tart filled with custard and topped with fresh fruit.', price: 9.5, rate: 3.7, spiciness: 0, image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400' },
  { id: 8, name: 'Zabaione', description: 'Light, foamy custard made with egg yolks, sugar, and sweet wine.', price: 7, rate: 2.7, spiciness: 0, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
  { id: 9, name: 'Caponata', description: 'Sweet and sour Sicilian eggplant dish with celery, olives, and capers.', price: 8, rate: 2.6, spiciness: 1, image: 'https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?w=400' },
  { id: 10, name: 'Peperonata', description: 'Slow-cooked sweet peppers with onions and tomatoes.', price: 7.5, rate: 2.8, spiciness: 1, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
  { id: 11, name: 'Margherita Pizza', description: 'Classic pizza with tomato sauce, mozzarella and fresh basil.', price: 12, rate: 4.5, spiciness: 0, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
  { id: 12, name: 'Pasta Carbonara', description: 'Classic Roman pasta with eggs, cheese, pancetta and pepper.', price: 13, rate: 4.8, spiciness: 0, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400' },
  { id: 13, name: 'Tiramisu', description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone.', price: 8, rate: 4.9, spiciness: 0, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
  { id: 14, name: 'Bruschetta', description: 'Toasted bread topped with tomatoes, garlic and fresh basil.', price: 5, rate: 4.2, spiciness: 0, image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400' },
  { id: 15, name: 'Risotto', description: 'Creamy Italian rice dish cooked with broth and parmesan.', price: 14, rate: 4.6, spiciness: 0, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400' },
  { id: 16, name: 'Arancini', description: 'Crispy fried rice balls stuffed with meat sauce and mozzarella.', price: 7, rate: 4.3, spiciness: 1, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400' },
  { id: 17, name: 'Panna Cotta', description: 'Silky Italian cream dessert topped with berry sauce.', price: 7.5, rate: 4.7, spiciness: 0, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
  { id: 18, name: 'Focaccia', description: 'Soft Italian flatbread with olive oil, rosemary and sea salt.', price: 6, rate: 4.1, spiciness: 0, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 19, name: 'Osso Buco', description: 'Braised veal shanks with vegetables, white wine and broth.', price: 18, rate: 4.8, spiciness: 0, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' },
  { id: 20, name: 'Minestrone', description: 'Hearty Italian vegetable soup with pasta and beans.', price: 8, rate: 4.0, spiciness: 0, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' }
];
      this.filteredProducts = [...this.productArr];
      this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
      this.pagedProducts = this.filteredProducts.slice(0, this.pageSize);
      this.cdr.detectChanges();
    }
  });
}

  applyFilters() {
    const hasFilters = this.search || this.vegetarianOnly ||
      this.spiciness > 0 || this.minRating > 0 ||
      this.minPrice > 0 || this.maxPrice < 500 ||
      this.selectedCategoryId;

    if (hasFilters) {
      const filters: any = {};
      if (this.search) filters.Query = this.search;
      if (this.vegetarianOnly) filters.Vegetarian = true;
      if (this.spiciness > 0) filters.Spiciness = this.spiciness;
      if (this.minRating > 0) filters.Rate = this.minRating;
      if (this.minPrice > 0) filters.MinPrice = this.minPrice;
      if (this.maxPrice < 500) filters.MaxPrice = this.maxPrice;
      if (this.selectedCategoryId) filters.CategoryId = this.selectedCategoryId;

      this.api.filterProducts(filters).subscribe({
        next: (resp: any) => {
          this.filteredProducts = resp.data?.products || resp.products || [];
          this.currentPage = 1;
          this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
          this.updatePage();
          this.cdr.detectChanges();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.filteredProducts = [...this.productArr];
      this.currentPage = 1;
      this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
      this.updatePage();
    }
  }

  updatePage() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedProducts = this.filteredProducts.slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePage();
      window.scrollTo(0, 0);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePage();
      window.scrollTo(0, 0);
    }
  }

  toggleCategory(id: number) {
    if (this.selectedCategoryId === id) {
      this.selectedCategoryId = null;
    } else {
      this.selectedCategoryId = id;
    }
    this.applyFilters();
  }

  isSelected(id: number): boolean {
    return this.selectedCategoryId === id;
  }

  clearFilters() {
    this.search = '';
    this.selectedCategoryId = null;
    this.vegetarianOnly = false;
    this.spiciness = 0;
    this.minRating = 0;
    this.minPrice = 0;
    this.maxPrice = 500;
    this.filteredProducts = [...this.productArr];
    this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
    this.updatePage();
  }
}