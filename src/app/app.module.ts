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

@NgModule({
  declarations: [
    AppComponent,
    LoginPageComponent,
    LoginComponent,
    LoginComponent,
    RegistrationComponent,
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
        MatCheckboxModule
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
