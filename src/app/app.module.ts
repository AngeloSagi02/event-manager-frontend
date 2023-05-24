import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatExpansionModule} from "@angular/material/expansion";
import {MatInputModule} from "@angular/material/input";
import {ReactiveFormsModule} from "@angular/forms";
import {MatOptionModule} from "@angular/material/core";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";
import {LoginPageComponent} from "./Access/login-page/login-page.component";
import {LoginComponent} from "./Access/login/login.component";
import {MatGridListModule} from "@angular/material/grid-list";
import {MatIconModule} from '@angular/material/icon';
import { RegistrationComponent } from './Access/registration/registration.component';
import {MatCheckboxModule} from "@angular/material/checkbox";
import {RouterOutlet} from "@angular/router";
import { DashboardUtentiComponent } from './dashboard-utenti/dashboard-utenti.component';
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {AuthInterceptorService} from "./_services/auth-interceptor.service";
import {AppRoutingModule} from "./app-routing.module";
import {DeleteButtonComponent} from "./basicComponent/delete-button/delete-button.component";
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import { HomeComponent } from './home/home.component';
import {MatFormFieldModule} from "@angular/material/form-field";

@NgModule({
  declarations: [
    AppComponent,
    LoginPageComponent,
    LoginComponent,
    LoginComponent,
    DashboardUtentiComponent,
    RegistrationComponent,
      DeleteButtonComponent,
      DeleteButtonTestingComponent,
      HomeComponent
  ],
    imports: [
        BrowserModule,
        MatIconModule,
        BrowserAnimationsModule,
        MatExpansionModule,
        MatInputModule,
        ReactiveFormsModule,
        MatOptionModule,
        MatSelectModule,
        MatButtonModule,
        MatGridListModule,
        MatCheckboxModule,
        RouterOutlet,
        AppRoutingModule,
        HttpClientModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
    ],
  providers: [
      {
          provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true
      }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
