import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RegistrationComponent} from "./PagesComponent/Access/registration/registration.component";
import {PageNotFoundComponent} from "./PagesComponent/NotFound/page-not-found/page-not-found.component";
import {LoginPageComponent} from "./PagesComponent/Access/login-page/login-page.component";
import {HomeComponent} from "./Home/home/home.component";
import {InitComponent} from "./Init/init/init.component";

const routes: Routes = [
    {path: "", component: LoginPageComponent},
  {path: "login", component: LoginPageComponent},
  {path: "registrazione",component:RegistrationComponent},
  {
    path: "home", // homepage
    component: HomeComponent,// home page
  },
  {path: "init", component:InitComponent},
  {path: "**", component: PageNotFoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
