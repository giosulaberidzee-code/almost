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
        this.productArr = resp.data.products;
        this.filteredProducts = [...this.productArr];
        this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
        this.pagedProducts = this.filteredProducts.slice(0, this.pageSize);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('error:', err)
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