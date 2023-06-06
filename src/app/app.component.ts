import { Component } from '@angular/core';
import {ApplicationService} from "./_services/programServices/application.service";
import {Router} from "@angular/router";
import {DataInitializerServices} from "./_localServices/data-services.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Eventi FrontEnd';
  loginValid: boolean | undefined ;

  constructor(private app :ApplicationService, private route : Router,
              private data :DataInitializerServices) {
    this.loginValid = app.getValidAccess();
    if (!this.loginValid){
      this.route.navigate(["/"]);
    }

    this.data = new DataInitializerServices();

  }
}
