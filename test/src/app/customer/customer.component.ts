import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { FormsModule, NgForm, ReactiveFormsModule, FormControl, FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit {
  constructor(private activatedRoute: ActivatedRoute,
    private fb: FormBuilder) {
  }  

  formGroup!: FormGroup;
  fbFormGroup!: FormGroup;

  ngOnInit() {
    console.log(this.activatedRoute.snapshot.data);
    this.activatedRoute.params.subscribe(val => console.log(val));

    this.formGroup = new FormGroup({
      formUserName: new FormControl(null),
      formEmail: new FormControl(null),
    });

    this.fbFormGroup = this.fb.group({
      fbUserName: null,
      fbEmail: null
    });    
  }

  formSubmitForReactiveFormBuilder() {
    console.log(this.fbFormGroup.value);
  }

  formSubmitForReactiveForm() {
    console.log(this.formGroup.value);
  }

  @ViewChild("customerForm1") form!: NgForm;

  formSubmitForViewChild() {
    console.log(this.form.value);
  }

  varUserName: string = "";
  varEmail: string = "";

  formSubmit(formEvent: NgForm) {
    console.log(formEvent.value);
  }
}
