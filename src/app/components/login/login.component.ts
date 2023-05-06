import { Component } from '@angular/core';
import {NgForm} from "@angular/forms";
import {AuthService} from "../../auth/auth.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent{
    constructor(private authService: AuthService) {
    }
    onSubmit(form: NgForm){
        const email = form.value.email
        const password = form.value.password
        console.log({email:email, password:password})
        this.authService.signIn({email:email, password:password}).subscribe(data=> {
            console.log(data)
        })
    }
}
