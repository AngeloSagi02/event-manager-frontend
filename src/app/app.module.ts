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
import {AppRoutingModule} from "./app-routing.module";
import { DeleteButtonComponent } from './basicComponent/delete-button/delete-button.component';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import {HttpClientModule} from "@angular/common/http";
import { PushButtonComponent } from './basicComponent/push-button/push-button.component';
import { GetButtonComponent } from './basicComponent/get-button/get-button.component';
import { PutButtonComponent } from './basicComponent/put-button/put-button.component';
@NgModule({
  declarations: [
    AppComponent,
    LoginPageComponent,
    LoginComponent,
    LoginComponent,
    DeleteButtonComponent,
      DeleteButtonTestingComponent,
      PushButtonComponent,
      GetButtonComponent,
      PutButtonComponent
  ],
  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    MatExpansionModule,
    MatInputModule,
    ReactiveFormsModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule,
      HttpClientModule
  ],
  providers: [],
  exports: [
    DeleteButtonComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
