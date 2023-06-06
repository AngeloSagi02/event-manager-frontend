import { Injectable } from '@angular/core';
import {ApplicationService} from "./application.service";
import {Evento} from "../../_localServices/eventi.service";

@Injectable({
  providedIn: 'root'
})
export class InitService {
  private eventoArray!: Evento[]
  constructor(private app : ApplicationService) {

  }

  public initEventi() {
    this.eventoArray = [];
    // Numero 1
    const dataInizio1 = new Date(2023, 5, 1); // 1 Giugno 2023
    const dataFine1 = new Date(2023, 5, 3); // 3 Giugno 2023
    this.eventoArray.push(({
      id: "1",
      nome: "Serata sotto le stelle",
      descrizione: "Un evento unico nel suo genere, da non perdere assolutamente!",
      dataInizio: dataInizio1,
      dataFine: dataFine1,
      categoria: "Sociale",
      location: {
        lat: 41.12,
        lng: 14.78
      }
    }));

// Numero 2
    const dataInizio2 = new Date(2023, 5, 15); // 15 Giugno 2023
    const dataFine2 = new Date(2023, 5, 17); // 17 Giugno 2023
    this.eventoArray.push(({
      id: "2",
      nome: "Concerto in Piazza",
      descrizione: "Goditi un concerto emozionante all'aperto nella splendida Piazza principale",
      dataInizio: dataInizio2,
      categoria: "Sociale",

      dataFine: dataFine2,
      location: {
        lat: 41.12,
        lng: 14.78
      }
    }));

// Numero 3
    const dataInizio3 = new Date(2023, 6, 10); // 10 Luglio 2023
    const dataFine3 = new Date(2023, 6, 12); // 12 Luglio 2023
    this.eventoArray.push(({
      id: "3",
      nome: "Mostra d'arte contemporanea",
      descrizione: "Amira le opere d'arte degli artisti più talentuosi del momento",
      dataInizio: dataInizio3,
      dataFine: dataFine3,
      categoria: "Arte",

      location: {
        lat: 41.12,
        lng: 14.78
      }
    }));

// Numero 4
    const dataInizio4 = new Date(2023, 7, 5); // 5 Agosto 2023
    const dataFine4 = new Date(2023, 7, 7); // 7 Agosto 2023
    this.eventoArray.push(({
      id: "4",
      nome: "Conferenza sulle nuove tecnologie",
      descrizione: "Scopri le ultime innovazioni nel mondo della tecnologia",
      dataInizio: dataInizio4,
      dataFine: dataFine4,
      categoria: "Tecnologia",

      location: {
        lat: 41.12,
        lng: 14.78
      }
    }));

// Numero 5
    const dataInizio5 = new Date(2023, 8, 20); // 20 Settembre 2023
    const dataFine5 = new Date(2023, 8, 22); // 22 Settembre 2023
    this.eventoArray.push(({
      id: "5",
      nome: "Fiera del libro",
      descrizione: "Esplora una vasta selezione di libri e partecipa a interessanti conferenze",
      dataInizio: dataInizio5,
      dataFine: dataFine5,
      categoria: "Fiera",

      location: {
        lat: 41.13,
        lng: 14.79
      }
    }));

// Numero 6
    const dataInizio6 = new Date(2023, 9, 10); // 10 Ottobre 2023
    const dataFine6 = new Date(2023, 9, 12); // 12 Ottobre 2023
    this.eventoArray.push(({
      id: "6",
      nome: "Spettacolo teatrale",
      descrizione: "Goditi una serata di divertimento e intrattenimento con uno spettacolo teatrale coinvolgente",
      dataInizio: dataInizio6,
      categoria: "Teatro",

      dataFine: dataFine6,
      location: {
        lat: 41.11,
        lng: 14.77
      }
    }));

// Numero 7
    const dataInizio7 = new Date(2023, 10, 8); // 8 Novembre 2023
    const dataFine7 = new Date(2023, 10, 10); // 10 Novembre 2023
    this.eventoArray.push(({
      id: "7",
      nome: "Corso di cucina",
      descrizione: "Impara a preparare deliziosi piatti con un corso di cucina guidato da esperti chef",
      dataInizio: dataInizio7,
      categoria: "Cucina",
      dataFine: dataFine7,
      location: {
        lat: 41.12,
        lng: 14.78
      }
    }));

    this.app.saveData("eventi", this.eventoArray);
  }


}
