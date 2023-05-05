import { Component } from '@angular/core';

export interface Utente {
  nome : string;
  cognome : string;
  username : string;
  citta: string;
  datanascita: string;
}

const utenti: Utente[] = [
  {nome: "Pasquale", cognome:"Maggio", username : "pasqualem93@hotmail.com",
  citta: "Benevento", datanascita: "04/12/1993"},
  {nome: "Pasquale", cognome:"Maggio", username : "pasqualem93@hotmail.com",
    citta: "Benevento", datanascita: "04/12/1993"}
];


@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent {
  displayedColumns: string[] = ['nome', 'cognome', 'username', 'citta', 'datanascita'];
  dataSource: Utente[] = utenti;
}
