import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/card/card.component';
import { Product } from '../../../../models/product.interface';
import { ProductsService } from '../../../../services/products/products.service';

@Component({
  selector: 'app-popular-products',
  imports: [CardComponent],
  templateUrl: './popular-products.component.html',
  styleUrl: './popular-products.component.css',
})
export class PopularProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);

  productsList: Product[] = [];

  ngOnInit(): void {
    this.getAllProductsData();
  }

  getAllProductsData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.productsList = res.data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
