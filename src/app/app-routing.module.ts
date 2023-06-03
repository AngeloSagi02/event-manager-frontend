import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import {RegistrationComponent} from "./PagesComponent/Access/registration/registration.component";
import {AdminCategoriaComponent} from "./PagesComponent/adminCategoria/admin-categoria/admin-categoria.component";
import {PageNotFoundComponent} from "./PagesComponent/NotFound/page-not-found/page-not-found.component";
import {LoginPageComponent} from "./PagesComponent/Access/login-page/login-page.component";
import {LoginComponent} from "./PagesComponent/Access/login/login.component";

const routes: Routes = [
    {path: "", component: LoginPageComponent},
  {path: "registrazione",component:RegistrationComponent},

  {path: "deleteComponent", component: DeleteButtonTestingComponent},
  {path: "registrazione", component: RegistrationComponent},
  {path: "categoriaAdmin" , component:AdminCategoriaComponent},
  {path: "**", component: PageNotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
