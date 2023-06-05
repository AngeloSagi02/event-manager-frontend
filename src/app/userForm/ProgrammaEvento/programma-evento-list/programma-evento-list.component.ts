import {Component, Input} from '@angular/core';
import {ProgrammaEvento} from "../../../_services/api/v1/programmaEvento/programma-evento.service";

@Component({
  selector: 'app-programma-evento-list',
  templateUrl: './programma-evento-list.component.html',
  styleUrls: ['./programma-evento-list.component.css']
})
export class ProgrammaEventoListComponent {
  @Input() programmaEventoArray! : ProgrammaEvento[]

  vai() {
    this.programmaEventoArray.push({
      id:"3",
      durata:"2",
      dataInizioProgramma: "domani",
      descrizione: "qui",
      idEvento: "li"


    })
  }
}
