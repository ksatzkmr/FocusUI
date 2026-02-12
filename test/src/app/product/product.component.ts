import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { ClassifyPipe } from '../classify.pipe';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { filter, map } from 'rxjs/operators';

interface JSPDetails {
  userId: string,
  id: string,
  title: string,
  completed: boolean
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, // or [NgFor]
    NgxPaginationModule,
    ClassifyPipe,
    HttpClientModule 
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {

  constructor(private http: HttpClient) {
  }

  varTodos: JSPDetails[] = [];

  //need to understand the difference between ngOnInit() and constructor
  ngOnInit() {
    this.http.get<JSPDetails[]>("http://jsonplaceholder.typicode.com/todos")
      .pipe(
        map(data =>
          data.filter(response => response.completed )
        ),
    ).subscribe(res => {
      console.log(res);
      this.varTodos = res
    });

    this.generateRandomNumber();

    // () paranthesis is not required in the filter function.
    //filter(() => { }). just pass x => {} as we pass only one value that is x
    this.varRandomNumber50 = this.varRandomNumber50.filter(x => { 
      return x > 500;
    });

    this.varRandomNumber50.sort((x, y) => {
      return x - y; //ascending order. y - x is descending order
    });
  }

  varRandomNumber50: number[] = [];
  page: number = 1;
  rowCount: number = 5;

  generateRandomNumber() {
    //generate random from 1 to 1000 and push to an array variable
    for (let i = 0; i < 50; i++) {
      this.varRandomNumber50.push(Math.floor(Math.random() * 1000) + 1);
    }
  }

  //as per the documentation provided for ngx-pagination we should have a function
  //to receive the page number when we click the next page
  pageChanged(event: any) {
    this.page = event;
  }

  fruitDetails = [
    { name: 'Mango', price: 4.56, available: true },
    { name: 'Pear', price: 5, available: false },
    { name: 'Orange', price: 0.5612, available: true },
    { name: 'Banana', price: 0.34, available: true }
  ];

  fruits = ["Mango", "Apple", "WaterMelon", "Orange", "Pear"];


  varInStock: number = 10;
  childMethod() {
    console.log("A method in the product component was called.");
  }


  @Input() childVarProduct!: string;
  @Output() childVarEvent = new EventEmitter();

  passData(value: string) {
    this.childVarEvent.emit(value);
  }

}
