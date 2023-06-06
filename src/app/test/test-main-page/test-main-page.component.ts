import { Component } from '@angular/core';
import {ApplicationService, ModalitaApplicazione} from "../../_services/programServices/application.service";
import {Biglietto, BigliettoService} from "../../_services/api/v1/biglietto/biglietto.service";

@Component({
  selector: 'app-test-main-page',
  templateUrl: './test-main-page.component.html',
  styleUrls: ['./test-main-page.component.css']
})
export class TestMainPageComponent {

constructor(app : ApplicationService,
            private big : BigliettoService,
) {
  app.setModalita(ModalitaApplicazione.UTENTE);

  // test get biglietto



 }
}
