import {Component, ElementRef} from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective, NgForm, Validators} from "@angular/forms";
import {ErrorStateMatcher} from "@angular/material/core";
import {LoginIn, UtenteService} from "../../../_services/api/v1/utente/utente.service";
import {Router} from "@angular/router";
import {ApplicationService} from "../../../_services/programServices/application.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

    constructor(private elementRef: ElementRef,
                private user: UtenteService,
                private router: Router,
                private appl : ApplicationService
    ) {}  //BACKGROUND COLOR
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
                this.appl.setAutenticazione(this.loginAccess.value.email,
                    this.loginAccess.value.password);
                this.appl.setIdUtente(value.id);
                this.appl.setValidAccess();
                this.router.navigate(["/home"]).then(()=>{
                    window.location.reload();
                });

            },

            error => {
                // se i dati sono sbagliati
                this.erroreLogin = "i dati di accesso non sono corretti";
                console.log(this.loginAccess);
                console.log(error);
            })
    }

    registratiClick() {
        // todo registrati
        this.router.navigate(["/registrazione"]);
    }
}

class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
