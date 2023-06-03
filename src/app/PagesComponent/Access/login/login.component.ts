import {Component, ElementRef} from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective, NgForm, Validators} from "@angular/forms";
import {ErrorStateMatcher} from "@angular/material/core";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

    constructor(private elementRef: ElementRef) {}  //BACKGROUND COLOR
    ngAfterViewInit() {
        this.elementRef.nativeElement.ownerDocument
            .body.style.backgroundColor = '#4EC353';
    }

  loginAccess: FormGroup = new FormGroup(
      {
        email: new FormControl('', [Validators.email, Validators.required ])
        ,
        password: new FormControl('', [Validators.required, Validators.min(3)])
      })
  matcher = new MyErrorStateMatcher();


    accediClick() {
        // todo accedi
    }

    registratiClick() {
        // todo registrati

    }
}

class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
