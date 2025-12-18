import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly HttpClient = inject(HttpClient);
  getAllProducts(): Observable<any> {
    console.log(environment.baseUrl + 'products');

    return this.HttpClient.get(environment.baseUrl + 'products');
  }
}
