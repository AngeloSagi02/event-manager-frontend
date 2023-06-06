import {LocationGoogleMaps} from "../_services/api/v1/location/location.service";
import {HttpClient} from "@angular/common/http";
import {Inject} from "@angular/core";


export interface Evento {
  id: string
  nome: string
  descrizione: string
  dataInizio: Date
  dataFine: Date
  location: LocationGoogleMaps
  categoria: string

}

export class EventiManager {
  private eventoArray! : Evento[];

  private eventoIdMap : Map<String, Evento> // idEvento

  private eventoSortDataInizio : Evento[];
  private eventoSortDataFine : Evento[];

  private location : LocationGoogleMaps;
  private categoriaEventoMap: Map<string, Evento[]>;

   private beneventoLocation: LocationGoogleMaps = {
    lat: 41.1291,
    lng: 14.7815,
  };






  constructor() {
    this.eventoIdMap = new Map<String, Evento>();
    this.eventoSortDataInizio = [];
    this.eventoSortDataFine = [];
    this.categoriaEventoMap= new Map<string, Evento[]>();
    this.location = this.beneventoLocation;
  }

  public static EventiManagerBasic() : EventiManager{
    let a = new EventiManager();
    a.updateStruttura();
    return a;

  }
  public static EventiManager(eventi : Evento[], location : LocationGoogleMaps) : EventiManager{
    let a = new EventiManager();
    a.location = location;
    a.eventoArray = eventi;
    a.updateStruttura();
    return a;
  }


  private updateStruttura(){
    this.initEventoIdMap()
    this.sortEventiByDataInizio();
  this.sortEventiByDataFine();
  this.sortByDistanceFromLocation(this.location);
  this.populateCategoriaEventoMap();
  this.log();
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

    this.updateStruttura();

  }



  private initEventoIdMap() {
    this.eventoIdMap = new Map<string, Evento>();

    // Populate the eventoIdMap using the eventoArray
    for (const evento of this.eventoArray) {
      this.eventoIdMap.set(evento.id, evento);
    }

  }
  private sortEventiByDataInizio() {
    this.eventoSortDataInizio = [...this.eventoArray]; // Create a shallow copy of eventoArray

    // Sort the eventoSortDataInizio array based on the dataInizio property
    this.eventoSortDataInizio.sort((a, b) => a.dataInizio.getTime() - b.dataInizio.getTime());
  }

  private sortEventiByDataFine() {
    this.eventoSortDataFine = [...this.eventoArray]; // Create a shallow copy of eventoArray

    // Sort the eventoSortDataFine array based on the dataFine property
    this.eventoSortDataFine.sort((a, b) => a.dataFine.getTime() - b.dataFine.getTime());
  }


  // classe servizio
  private calculateDistance(location1: LocationGoogleMaps, location2: LocationGoogleMaps): number {
    // Calculate the distance between two locations using a suitable formula or algorithm
    // Here's an example using the Euclidean distance formula
    const latDiff = location2.lat - location1.lat;
    const lngDiff = location2.lng - location1.lng;
    return Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
  }

  private sortByDistanceFromLocation(location: LocationGoogleMaps): Evento[]{
    // Calculate the distance between the given location and each event's location
    const distanciaMap = new Map<Evento, number>();
    for (const evento of this.eventoArray) {
      const distancia = this.calculateDistance(location, evento.location);
      distanciaMap.set(evento, distancia);
    }

    // Sort the eventos array based on the distance in ascending order
    this.eventoArray.sort((a, b) => {
      const distanciaA = distanciaMap.get(a) ?? 0;
      const distanciaB = distanciaMap.get(b) ?? 0;
      return distanciaA - distanciaB;
    });

    return this.eventoArray;
  }

  public aggiungiEvento(evento: Evento) {
    this.eventoArray.push(evento);
    this.updateStruttura();
  }

  public rimuoviEventoById(eventoId: string) {
    const eventoIndex = this.eventoArray.findIndex(evento => evento.id === eventoId);
    if (eventoIndex !== -1) {
      const evento = this.eventoArray[eventoIndex];
      this.eventoArray.splice(eventoIndex, 1);
      this.eventoIdMap.delete(evento.id);
      this.updateStruttura();
    }
  }


  public getCategorie(): string[]{

    return Array.from(this.categoriaEventoMap.keys());
  }

  public getEventiFromDate(startDate: Date, endDate: Date): Evento[] {
    return this.eventoArray.filter(evento =>
        evento.dataInizio >= startDate && evento.dataFine <= endDate
    );
  }

  public clone(): EventiManager {
      const clonedManager = new EventiManager();
      clonedManager.eventoArray = [...this.eventoArray];
      clonedManager.eventoIdMap = new Map(this.eventoIdMap);
      clonedManager.eventoSortDataInizio = [...this.eventoSortDataInizio];
      clonedManager.eventoSortDataFine = [...this.eventoSortDataFine];
      clonedManager.location = { ...this.location };
      return clonedManager;
    }

  private populateCategoriaEventoMap() {
    this.categoriaEventoMap.clear();
    for (const evento of this.eventoArray) {
      const categoria = evento.categoria;
      if (this.categoriaEventoMap.has(categoria)) {
        this.categoriaEventoMap.get(categoria)?.push(evento);
      } else {
        this.categoriaEventoMap.set(categoria, [evento]);
      }
    }
  }
  public  getAllEventi(){
    return this.eventoArray;
  }
  public getEventiByCategoria(categoria: string): Evento[] | undefined {
    return this.categoriaEventoMap.get(categoria);
  }

  public console(){
    console.log(this.eventoArray);
  }

  private log() {
    console.log("eventoArray:");
    console.log(this.eventoArray);
    console.log("eventoIdMap:");
    console.log(this.eventoIdMap);
    console.log("eventoSortDataInizio:");
    console.log(this.eventoSortDataInizio);
    console.log("eventoSortDataFine:");
    console.log(this.eventoSortDataFine);
    console.log("location:");
    console.log(this.location);
    console.log("categoriaEventoMap:");
    console.log(this.categoriaEventoMap);
  }



}
