import { Component } from '@angular/core';
import {ProgrammaEvento} from "../../_services/api/v1/programmaEvento/programma-evento.service";

@Component({
  selector: 'app-programma-evento',
  templateUrl: './programma-evento.component.html',
  styleUrls: ['./programma-evento.component.css']
})
export class ProgrammaEventoComponent {
  protected programmaEvento : ProgrammaEvento = {
    idEvento:"2",
    dataInizioProgramma: "04/12/1993 3:30",
    durata: "02:00",
    descrizione:"testo prova"
  }
  protected programmaEvento2 : ProgrammaEvento = {
    idEvento:"2",
    dataInizioProgramma: "04/12/1993 4:30",
    durata: "02:00",
    descrizione:"testo prova"
  }
  protected array : ProgrammaEvento[] =[this.programmaEvento,this.programmaEvento2]
  constructor() {

  }



}
