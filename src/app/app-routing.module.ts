import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import {DashboardUtentiComponent} from "./dashboard-utenti/dashboard-utenti.component";
import {RegistrationComponent} from "./Access/registration/registration.component";
import {LoginPageComponent} from "./Access/login-page/login-page.component";

const routes: Routes = [
 // {path: "login", component: LoginComponent},
 // {path: "register", component: RegisterComponent},
  {path: "", component: LoginPageComponent},
  {path: "deleteComponent", component: DeleteButtonTestingComponent},
  {path: "dashboardUtenti", component: DashboardUtentiComponent},
  {path: "registrazione", component:RegistrationComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
