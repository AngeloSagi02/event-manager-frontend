import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DeleteButtonTestingComponent} from "./test/delete-button-testing/delete-button-testing.component";
import {DashboardUtentiComponent} from "./dashboard-utenti/dashboard-utenti.component";
import {RegistrationComponent} from "./Access/registration/registration.component";
import {AdminCategoriaComponent} from "./pages/adminCategoria/admin-categoria/admin-categoria.component";

const routes: Routes = [
    {path: "", component: RegistrationComponent},
  {path: "deleteComponent", component: DeleteButtonTestingComponent},
  {path: "dashboardUtenti", component: DashboardUtentiComponent},
  {path: "registrazione", component: RegistrationComponent},
  {path: "categoriaAdmin" , component:AdminCategoriaComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
