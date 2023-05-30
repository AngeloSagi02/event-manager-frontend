import { Injectable } from '@angular/core';

export interface Biglietto {
  id: string;
  idEvent: string;
  data: Date;
  location: string;
  idUtente: string;
  nBiglietto: number;
  prezzo: number | null;
}

export interface Prenotazione{
  idUtente : string;
  idBiglietto : string;
}

export interface CreazioneBiglietto{
  idEvento : string;
  numeroBiglietti:number
}

@Injectable({
  providedIn: 'root'
})
export class BigliettoService {

  constructor() { }
}
