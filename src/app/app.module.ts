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
import { ParcheggioFormNewComponent } from './userForm/Parcheggi/parcheggio-form-New/parcheggio-form-new.component';
import { MappaGoogleComponent } from './basicComponent/mappa-google/mappa-google.component';
import {GoogleMapsModule} from "@angular/google-maps";
import { ParcheggioComponent } from './test/parcheggio/parcheggio.component';
import { InputLabelComponent } from './basicComponent/input-label/input-label.component';
import { ParcheggioFormVediComponent } from './userForm/Parcheggi/parcheggio-form-vedi/parcheggio-form-vedi.component';
import { ParcheggiSelezionaComponent } from './userForm/Parcheggi/parcheggi-seleziona/parcheggi-seleziona.component';
import { SelectCategoriaComponent } from './userForm/Categoria/select-categoria/select-categoria.component';
import { MostraCategoriaComponent } from './userForm/Categoria/mostra-categoria/mostra-categoria.component';
import { SelectRadioCategorieComponent } from './userForm/Categoria/select-radio-categorie/select-radio-categorie.component';
import { SelectedCategoriaTestComponent } from './test/selectedCategoria/selected-categoria-test/selected-categoria-test.component';
import { RecensioneNewComponent } from './userForm/Recensione/recensione-new/recensione-new.component';
import { RecensioneListaComponent } from './userForm/Recensione/recensione-lista/recensione-lista.component';
import { RecensioneTestComponent } from './test/recensione-test/recensione-test.component';
import {MatSliderModule} from "@angular/material/slider";
import { RecensioneViewComponent } from './userForm/Recensione/recensione-view/recensione-view.component';
import { ProgrammaEventoViewComponent } from './userForm/ProgrammaEvento/programma-evento-view/programma-evento-view.component';
import { ProgrammaEventoEditComponent } from './userForm/ProgrammaEvento/programma-evento-edit/programma-evento-edit.component';
import { ProgrammaEventoComponent } from './test/programma-evento/programma-evento.component';
import {MatStepperModule} from "@angular/material/stepper";
import { ProgrammaEventoListComponent } from './userForm/ProgrammaEvento/programma-evento-list/programma-evento-list.component';
import { BigliettoViewComponent } from './userForm/Biglietto/biglietto-view/biglietto-view.component';
import { BigliettoDeleteComponent } from './userForm/Biglietto/biglietto-delete/biglietto-delete.component';
import { BigliettoCreaPOSTComponent } from './userForm/Biglietto/biglietto-crea-post/biglietto-crea-post.component';
import { BigliettoDisponibilitaIdEventoGETComponent } from './userForm/Biglietto/biglietto-disponibilita-id-evento-get/biglietto-disponibilita-id-evento-get.component';
import { BigliettoPrenotaIdBigliettoPostComponent } from './userForm/Biglietto/biglietto-prenota-id-biglietto-post/biglietto-prenota-id-biglietto-post.component';
import { BigliettoPrenotaIdBigliettoDELETEComponent } from './userForm/Biglietto/biglietto-prenota-id-biglietto-delete/biglietto-prenota-id-biglietto-delete.component';
import { BigliettoEventoIdBigliettoDisponibileTrueComponent } from './userForm/Biglietto/biglietto-evento-id-biglietto-disponibile-true/biglietto-evento-id-biglietto-disponibile-true.component';
import { BigliettoEventoIdBigliettoDisponibileFalseComponent } from './userForm/Biglietto/biglietto-evento-id-biglietto-disponibile-false/biglietto-evento-id-biglietto-disponibile-false.component';
import { BigliettoEventoIdEventoComponent } from './userForm/Biglietto/biglietto-evento-id-evento/biglietto-evento-id-evento.component';
import { BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent } from './userForm/Biglietto/biglietto-prenotazione-evento-id-evento-utente-id-utente/biglietto-prenotazione-evento-id-evento-utente-id-utente.component';
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatNativeDateModule} from '@angular/material/core';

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
      ParcheggioFormNewComponent,
      MappaGoogleComponent,
      ParcheggioComponent,
      InputLabelComponent,
      ParcheggioFormVediComponent,
      ParcheggiSelezionaComponent,
      SelectCategoriaComponent,
      MostraCategoriaComponent,
      SelectRadioCategorieComponent,
      SelectedCategoriaTestComponent,
      RecensioneNewComponent,
      RecensioneListaComponent,
      RecensioneTestComponent,
      RecensioneViewComponent,
      ProgrammaEventoViewComponent,
      ProgrammaEventoEditComponent,
      ProgrammaEventoComponent,
      ProgrammaEventoListComponent,
      BigliettoViewComponent,
      BigliettoDeleteComponent,
      BigliettoCreaPOSTComponent,
      BigliettoDisponibilitaIdEventoGETComponent,
      BigliettoPrenotaIdBigliettoPostComponent,
      BigliettoPrenotaIdBigliettoDELETEComponent,
      BigliettoEventoIdBigliettoDisponibileTrueComponent,
      BigliettoEventoIdBigliettoDisponibileFalseComponent,
      BigliettoEventoIdEventoComponent,
      BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent,
  ],
    imports: [
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        BrowserModule,
        BrowserAnimationsModule,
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
        GoogleMapsModule,
        MatSliderModule,
        MatStepperModule,
        MatDatepickerModule

    ],
  providers: [
      {
          provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true
      }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
