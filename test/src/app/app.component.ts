import { Component, ViewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { CommonModule } from '@angular/common';
import { CustomerComponent } from './customer/customer.component';
import { ProfileService } from './profile.service';
import { UsersComponent } from './users/users.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    ProductComponent,
    CustomerComponent,
    CommonModule,
    UsersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
  //providers: [ProfileService]
})
export class AppComponent {
  varShowChildComponent: boolean = false;
  quantity: number = 0;
  @ViewChild(ProductComponent) product!: ProductComponent;

  constructor(private router: Router, private profileService: ProfileService) {

  }

  logIn() {
    this.profileService.loggedIn();
  }

  navigateToCustomer() {
    this.router.navigateByUrl("/customer/10");
  }

  ngAfterViewInit() {
    this.product.childMethod();
    this.quantity = this.product.varInStock;
    console.log("updated quantity: " + this.quantity);
  }


  title = 'test';
  products = ["Apple", "Orange", "WaterMelon"];
  enableButton = false;

  parentVarProduct = 'Value from parent component (app.component.ts)'
  parentVarGetData = '';

  showMessage() {
    alert("Show Message Method Works!");
  }

  getData(getValue: string) {
    this.parentVarGetData = getValue;
  }

  showChildComponent() {
    this.varShowChildComponent = true;
  }

  hideChildComponent() {
    this.varShowChildComponent = false;
  }
}
