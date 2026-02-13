import { Routes } from '@angular/router';
import { CustomerComponent } from './customer/customer.component';
import { authGuard } from './auth.guard';
import { ProductComponent } from './product/product.component';
import { CustomerWidgetComponent } from './customer-widget/customer-widget.component';
import { sampleResolver } from './sample.resolver';
import { UsersComponent } from './users/users.component';

export const routes: Routes = [
  {     
    path: "product",
    canActivate: [authGuard],
    component: ProductComponent,
    pathMatch: "full", 
  },
  {
    path: "users",    
    component: UsersComponent,
    pathMatch: "full",
  },
  {
    path: "customer",
    component: CustomerComponent,
    resolve: { message: sampleResolver },
    children: [
      {
        path: "customer-widget",
        component: CustomerWidgetComponent
      }
    ]
  },
  /*  { path: "customer/:id", component: CustomerComponent },*/
];
