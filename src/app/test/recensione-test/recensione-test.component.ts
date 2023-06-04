import { Component } from '@angular/core';
import {Recensione} from "../../_services/api/v1/recensione/recensione.service";

@Component({
  selector: 'app-recensione-test',
  templateUrl: './recensione-test.component.html',
  styleUrls: ['./recensione-test.component.css']
})
export class RecensioneTestComponent {
  protected recensione : Recensione;
  protected recensioneArray : Recensione[];
  constructor() {
    this.recensione = {
      id:"ciao",
      idEvento:"1",
      idUtente:"1",
      nomeCognome: "Pasquale Maggio",
      numeroStelle:3,
      testo:"ciao buongiorno"
    }
    this.recensioneArray = [{
      id:"ciao",
      idEvento:"1",
      idUtente:"1",
      nomeCognome: "Pasquale Maggio",
      numeroStelle:3,
      testo:"ciao buongiorno"
    },{
      id:"2",
      idEvento:"1",
      idUtente:"12",
      nomeCognome: "Siria Zollo",
      numeroStelle:5,
      testo:"ciao buongiorno"
    }]
  }

}
