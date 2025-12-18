import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './layouts/blank-layout/blank-layout.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { CartComponent } from './features/cart/cart.component';
import { ProductsComponent } from './features/products/products.component';
import { BrandsComponent } from './features/brands/brands.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { DetailsComponent } from './features/details/details.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { NotfoundComponent } from './features/notfound/notfound.component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: '' , component:AuthLayoutComponent, children: [
        {path: 'login', component:LoginComponent, title: 'Login page'},
        {path: 'register', component: RegisterComponent, title: 'Register page'},
     ] 
    },
    {path: '', component: BlankLayoutComponent, children: [
       {path: 'home', component: HomeComponent, title: 'Home page'},
       {path: 'cart', component: CartComponent, title: 'Cart page'},
       {path: 'products', component: ProductsComponent, title: 'Products page'},
       {path: 'brands', component: BrandsComponent, title: 'Brands'},
       {path: 'categories', component: CategoriesComponent, title: 'Categories page'},
       {path: 'details/:slug/:id ', component: DetailsComponent, title: 'Details page'},
       {path: 'details/:id ', component: DetailsComponent, title: 'Details page'},

       {path: 'checkout', component: CheckoutComponent, title: 'Checkout page'},
  
 
    ]
    },
    {path: '**', component: NotfoundComponent, title: 'Not Found page' }

];
