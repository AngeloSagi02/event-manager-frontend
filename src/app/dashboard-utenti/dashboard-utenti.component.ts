import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-utenti',
  templateUrl: './dashboard-utenti.component.html',
  styleUrls: ['./dashboard-utenti.component.css']
})
export class DashboardUtentiComponent {
  private uri:string = "http://localhost:8080/admin/utents";

}
