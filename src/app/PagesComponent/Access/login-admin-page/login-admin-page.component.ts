import { Component } from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective, NgForm, Validators} from "@angular/forms";
import {ErrorStateMatcher} from "@angular/material/core";
import {LoginIn, UtenteService} from "../../../_services/api/v1/utente/utente.service";

@Component({
  selector: 'app-login-admin-page',
  templateUrl: './login-admin-page.component.html',
  styleUrls: ['./login-admin-page.component.css']
})
export class LoginAdminPageComponent {

    constructor(private user: UtenteService) {
    }
  loginAccess: FormGroup = new FormGroup(
      {
        email: new FormControl('', [Validators.email, Validators.required ])
        ,
        password: new FormControl('', [Validators.required, Validators.min(3)])
      })
  matcher = new MyErrorStateMatcher();
  erroreLogin: any;

  accediClick() {
        this.user.inviaDatiAccesso(this.loginAccess.value as LoginIn)
            .subscribe(
                value => {

                }
            )
  }
}

class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
