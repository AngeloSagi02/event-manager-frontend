import {Component, ElementRef} from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective, NgForm, Validators} from "@angular/forms";
import {ErrorStateMatcher} from "@angular/material/core";
import {ApplicationService} from "../../../_services/programServices/application.service";
import {LoginIn, UtenteService} from "../../../_services/api/v1/utente/utente.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

    constructor(private elementRef: ElementRef, private user: UtenteService) {}  //BACKGROUND COLOR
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
    erroreLogin: string = "";


    accediClick() {
        this.user.inviaDatiAccesso(
            this.loginAccess.value as LoginIn
        ).subscribe(
            value => {
                // se i dati sono corretti
                console.log("risultato del login" + value);
                
            },
            error => {
                // se i dati sono sbagliati
                this.erroreLogin = "i dati non sono corretti";
            })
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
