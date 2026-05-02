import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'https://restaurantapi.stepacademy.ge/api';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`, {
      headers : {
         'X-API-KEY' : "87c99c38-b047-482f-85bc-3bab86bf4478"
      }
    });
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  filterProducts(filters: {
    categoryId?: number;
    isVegetarian?: boolean;
    spiciness?: number;
    minRating?: number;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }): Observable<any> {
    let params = new HttpParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });
    return this.http.get(`${this.apiUrl}/products/filter`, { params });
  }
}