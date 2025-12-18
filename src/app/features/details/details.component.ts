import { Product } from './../../models/product.interface';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ProductDetailsService } from './services/product-details.service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productDetailsService = inject(ProductDetailsService);
  id: string | null = null;
  productDetails: Product = {} as Product;
  params: string | { 'id ': String; slug: String } | Params = '';

  ngOnInit(): void {
    this.getProductId();
  }

  getProductId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {
        this.id = urlParams.get('id ');
        if (this.id) {
          this.getProductDetailsData();
        }
      },
    });
  }
  getProductDetailsData(): void {
    this.productDetailsService.getProductDetails(this.id).subscribe({
      next: (res) => {
        console.log('res.data');
        console.log(res.data);

        this.productDetails = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
