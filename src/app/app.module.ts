import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {HttpClientModule} from "@angular/common/http";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatTableModule} from "@angular/material/table";
import {CreaEventoComponent} from "./Evento/CreaEvento/crea-evento/crea-evento.component";
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import {MatButtonModule} from "@angular/material/button";
import {FormsModule} from "@angular/forms";
import {MatInputModule} from "@angular/material/input";
import {MatExpansionModule} from "@angular/material/expansion";
import {MatSelectModule} from "@angular/material/select";
import { ProgrammaComponent } from './Evento/programma/programma.component';
import { ParcheggiComponent } from './Evento/parcheggi/parcheggi.component';
import { CategorieFormatoComponent } from './Evento/categorie-formato/categorie-formato.component';
import { RecensioneComponent } from './Evento/recensione/recensione.component';
import { MappaLocationComponent } from './Evento/mappa-location/mappa-location.component';
import { BigliettiComponent } from './Evento/biglietti/biglietti.component';
import { MenuComponent } from './header/menu/menu.component';
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";

@NgModule({
  declarations: [
    AppComponent,
    CreaEventoComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    ProgrammaComponent,
    ParcheggiComponent,
    CategorieFormatoComponent,
    RecensioneComponent,
    MappaLocationComponent,
    BigliettiComponent,
    MenuComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatExpansionModule,
    MatSelectModule,
    MatDatepickerModule,
      MatDatepickerModule, MatNativeDateModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
