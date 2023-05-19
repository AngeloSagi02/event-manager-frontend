import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";

const routes: Routes = [
 // {path: "login", component: LoginComponent},
 // {path: "register", component: RegisterComponent},
  {path: "deleteComponent", component: DeleteButtonTestingComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
