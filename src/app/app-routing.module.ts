import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import {RegistrationComponent} from "./PagesComponent/Access/registration/registration.component";
import {AdminCategoriaComponent} from "./PagesComponent/adminCategoria/admin-categoria/admin-categoria.component";
import {PageNotFoundComponent} from "./PagesComponent/NotFound/page-not-found/page-not-found.component";
import {LoginPageComponent} from "./PagesComponent/Access/login-page/login-page.component";
import {CercaEventoComponent} from "./PagesComponent/CercaEvento/cerca-evento/cerca-evento.component";
import {LoginAdminPageComponent} from "./PagesComponent/Access/login-admin-page/login-admin-page.component";
import {ParcheggioComponent} from "./test/parcheggio/parcheggio.component";
import {
  SelectedCategoriaTestComponent
} from "./test/selectedCategoria/selected-categoria-test/selected-categoria-test.component";
import {RecensioneTestComponent} from "./test/recensione-test/recensione-test.component";
import {ProgrammaEventoComponent} from "./test/programma-evento/programma-evento.component";
import {HomeComponent} from "./test/home/home.component";
import {TestMainPageComponent} from "./test/test-main-page/test-main-page.component";
import {ToolboxComponent} from "./basicComponent/Menu/toolbox/toolbox.component";
import {ErrorDialogComponent} from "./basicComponent/messageDialog/error-dialog/error-dialog.component";

const routes: Routes = [
    {path: "", component: ToolboxComponent},
  {path: "login", component: LoginPageComponent},
  {path:"loginAdmin", component:LoginAdminPageComponent},
  {path: "registrazione",component:RegistrationComponent},
  {path: "cercaEvento", component:CercaEventoComponent},
  {path: "deleteComponent", component: DeleteButtonTestingComponent},
  {path: "categoriaAdmin" , component:AdminCategoriaComponent},
  {path: "parcheggio" , component:ParcheggioComponent},
  {path: "home" , component: HomeComponent},
  {path: "selectedCategoria", component:SelectedCategoriaTestComponent},
  {path: "recensioneTest", component:RecensioneTestComponent},
  {path: "programmaTest", component:ProgrammaEventoComponent},
  {path: "maintest", component:TestMainPageComponent},
  {path: "**", component: PageNotFoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
