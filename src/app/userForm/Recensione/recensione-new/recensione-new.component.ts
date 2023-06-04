import {Component, Input, Output} from '@angular/core';
import {Recensione, RecensioneService} from "../../../_services/api/v1/recensione/recensione.service";

@Component({
  selector: 'app-recensione-new',
  templateUrl: './recensione-new.component.html',
  styleUrls: ['./recensione-new.component.css']
})
export class RecensioneNewComponent {
   @Input() recensioneInput! : Recensione;

  constructor(private recensione : RecensioneService) {
  }


  salvaRecensione() {
    this.recensione.salvaNuovaRecensione(this.recensioneInput).subscribe(
        value => {
          console.log("recensione salvata correttamente");
        },error => {
          console.error("errore nell'invio della recensione");
          console.error(error);
        })
  }

    modificaRecensione() {

    }

    eliminaRecensione() {

    }
}
