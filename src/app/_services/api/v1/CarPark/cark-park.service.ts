import { Injectable } from '@angular/core';
import {LocationGoogleMaps} from "../location/location.service";

export interface CarPark {
  id?: string;
  nomeParcheggio: string;
  indirizzo: string;
  descrizione: string;
  costoOrario: string;
  orarioAperturaEChiusura: string;
  apertoAlPubblico: boolean;
  idEventi?: string[];
  idUtente?: string;
  location?:LocationGoogleMaps
  maxPostiDisponibili:number;
}

@Injectable({
  providedIn: 'root'
})
export class CarkParkService {

  constructor() { }

  public  parcheggioEsempio():CarPark{
    return {
      nomeParcheggio:"Nome Parcheggio",
      indirizzo:"via antonio de rienzo 4 benevento",
      descrizione: "descrizione prova",
      costoOrario: "costo parcheggio",
      orarioAperturaEChiusura: "9 - 12 ",
      apertoAlPubblico: true,
      maxPostiDisponibili:200,
      location:{
        lat: -25.344,
        lng: 131.031 ,
      }
    }
  }
}
