import { Component } from '@angular/core';
import {ApplicationService, ModalitaApplicazione} from "../../_services/programServices/application.service";

@Component({
  selector: 'app-test-main-page',
  templateUrl: './test-main-page.component.html',
  styleUrls: ['./test-main-page.component.css']
})
export class TestMainPageComponent {

constructor(app : ApplicationService) {
  app.setModalita(ModalitaApplicazione.UTENTE);

 }
}
