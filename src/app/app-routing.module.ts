import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardComponent} from "./old/components/dashboard/dashboard.component";
import {LoginComponent} from "./old/components/login/login.component";
import {RegisterComponent} from "./old/components/register/register.component";
import {TestConIdComponentComponent} from "./old/test/test-con-id-component/test-con-id-component.component";

const routes: Routes = [
  {path: "", component: DashboardComponent},
 // {path: "login", component: LoginComponent},
 // {path: "register", component: RegisterComponent},
  {path: "test/:id", component:TestConIdComponentComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
