import {Component} from '@angular/core';
import {ApplicationService, ModalitaApplicazione} from "../../../_services/programServices/application.service";


@Component({
  selector: 'app-toolbox',
  templateUrl: './toolbox.component.html',
  styleUrls: ['./toolbox.component.css']
})
export class ToolboxComponent {
  protected modalita! : ModalitaApplicazione;

  constructor(private app : ApplicationService) {


    //test
    app.setModalita(ModalitaApplicazione.UTENTE);


    // fine test
    this.getModalita();

  }
  getModalita(){
    this.modalita=this.app.getModalita();
  }

  protected readonly ModalitaApplicazione = ModalitaApplicazione;

  changeModalita(modalita: ModalitaApplicazione) {
    this.app.setModalita(modalita);
    this.getModalita();
  }
}
