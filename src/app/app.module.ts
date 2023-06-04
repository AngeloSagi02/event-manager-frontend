import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatExpansionModule} from "@angular/material/expansion";
import {MatInputModule} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatOptionModule} from "@angular/material/core";
import {MatSelectModule} from "@angular/material/select";
import {MatButtonModule} from "@angular/material/button";
import {LoginPageComponent} from "./PagesComponent/Access/login-page/login-page.component";
import {HomeComponent} from "./test/home/home.component";
import {LoginComponent} from "./PagesComponent/Access/login/login.component";
import {MatGridListModule} from "@angular/material/grid-list";
import {MatIconModule} from '@angular/material/icon';
import { RegistrationComponent } from './PagesComponent/Access/registration/registration.component';
import {MatCheckboxModule} from "@angular/material/checkbox";
import {RouterOutlet} from "@angular/router";
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {AuthInterceptorService} from "./_services/auth-interceptor.service";
import {AppRoutingModule} from "./app-routing.module";
import {DeleteButtonComponent} from "./basicComponent/delete-button/delete-button.component";
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import { AdminCategoriaComponent } from './PagesComponent/adminCategoria/admin-categoria/admin-categoria.component';
import { ErrorDialogComponent } from './basicComponent/messageDialog/error-dialog/error-dialog.component';
import {MatDialogModule} from "@angular/material/dialog";
import { PageNotFoundComponent } from './PagesComponent/NotFound/page-not-found/page-not-found.component';
import { HeaderComponent } from './PagesComponent/HeaderFooter/header/header.component';
import { FooterComponent } from './PagesComponent/HeaderFooter/footer/footer.component';
import { CercaEventoComponent } from './PagesComponent/CercaEvento/cerca-evento/cerca-evento.component';
import { CategoriaRadioComponent } from './CategoriaElement/categoria-radio/categoria-radio.component';
import { LoginAdminPageComponent } from './PagesComponent/Access/login-admin-page/login-admin-page.component';
import { ParcheggioFormComponent } from './userForm/Parcheggi/parcheggio-form/parcheggio-form.component';
import { MappaGoogleComponent } from './basicComponent/mappa-google/mappa-google.component';
import {GoogleMapsModule} from "@angular/google-maps";
import { ParcheggioComponent } from './test/parcheggio/parcheggio.component';
import { InputLabelComponent } from './basicComponent/input-label/input-label.component';

@NgModule({
  declarations: [
      AppComponent,
      HomeComponent,
    LoginPageComponent,
    LoginComponent,
    LoginComponent,
    RegistrationComponent,
      DeleteButtonComponent,
      DeleteButtonTestingComponent,
      AdminCategoriaComponent,
      ErrorDialogComponent,
      PageNotFoundComponent,
      HeaderComponent,
      FooterComponent,
      CercaEventoComponent,
      CategoriaRadioComponent,
      LoginAdminPageComponent,
      ParcheggioFormComponent,
      MappaGoogleComponent,
      ParcheggioComponent,
      InputLabelComponent,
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
        FormsModule,
        MatDialogModule,
        HttpClientModule,
        GoogleMapsModule

    ],
  providers: [
      {
          provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true
      }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
