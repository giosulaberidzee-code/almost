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
  selectedCategories: number[] = [];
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
        console.log('first product:', this.productArr[0]);
        this.filteredProducts = [...this.productArr];
        this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
        this.pagedProducts = this.filteredProducts.slice(0, this.pageSize);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('error:', err);
      }
    });
  }

  applyFilters() {
    this.currentPage = 1;
    this.filteredProducts = this.productArr.filter(p => {
      const matchSearch = !this.search || p.name.toLowerCase().includes(this.search.toLowerCase());
      const matchVeg = this.vegetarianOnly ? p.isVegetarian : true;
      const matchSpicy = this.spiciness > 0 ? p.spiciness === this.spiciness : true;
      const matchRating = p.rating >= this.minRating;
      const matchPrice = p.price >= this.minPrice && p.price <= this.maxPrice;
      const matchCat = this.selectedCategories.length > 0 ? this.selectedCategories.includes(p.categoryId) : true;
      return matchSearch && matchVeg && matchSpicy && matchRating && matchPrice && matchCat;
    });
    this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
    this.updatePage();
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
    const idx = this.selectedCategories.indexOf(id);
    if (idx > -1) this.selectedCategories.splice(idx, 1);
    else this.selectedCategories.push(id);
    this.applyFilters();
  }

  clearFilters() {
    this.search = '';
    this.selectedCategories = [];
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