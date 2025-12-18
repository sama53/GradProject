import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../../services/categories/categories.service';
import { Category } from '../../../../models/category.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-popular-categories',
  imports: [ CarouselModule ],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css'
})
export class PopularCategoriesComponent implements OnInit {
private readonly categoriesService = inject(CategoriesService);
categorieslist: Category[] = [];
categoriesOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    navSpeed: 700,
  
    navText: ['<', '>'],

    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }

ngOnInit(): void {
  this.getAllCategoriesData();

}
getAllCategoriesData(): void {
  this.categoriesService.getAllCategories().subscribe({
    next: (res) => {
      console.log(res.data);
      this.categorieslist = res.data;
    },
    error: (err) => {
      console.error(err);
    }
  });
}
}
