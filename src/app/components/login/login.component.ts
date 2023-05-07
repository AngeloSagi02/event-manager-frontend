import { Component } from '@angular/core';
import {NgForm} from "@angular/forms";
import {AuthService} from "../../auth/auth.service";
import {HttpRestService} from "../../services/http-rest.service";


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent{
    constructor(private httpService: HttpRestService) {}
    onSubmit(form: NgForm){
        const email = form.value.email;
        const password = form.value.password;
        console.info(email,password);
        this.httpService.setAuthentication(email,password);


       // this.authService.signIn({email:email, password:password}).subscribe(data=> {
          //  console.log(data)
      //  })


        console.info(this.httpService.get("admin/Users").subscribe());

    }
}
