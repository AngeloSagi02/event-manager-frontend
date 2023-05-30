import { Injectable } from '@angular/core';

export interface CarPark {
  id: string;
  name: string;
  address: string;
  description: string;
  hourlyRate: string;
  openingHours: string;
  openToPublic: boolean;
  eventIds: string[];
  userId: string;
  latitude?: number;
  longitude?: number;
  maxParkingSpaces: string;
}

export interface CreateCarPark {
  nomeParcheggio: string;
  indirizzo: string;
  descrizione?: string;
  costoOrario: string;
  orarioAperturaEChiusura: string;
  apertoAlPubblico?: boolean;
  idEventi: string[];
  idUtente: string;
  latitude?: number;
  longitude?: number;
  maxParkingSpaces?: string;
}

export interface ModificaCarPark{
  nomeParcheggio: string;
  descrizione?: string;
  costoOrario: string;
  orarioAperturaEChiusura: string;
  apertoAlPubblico?: boolean;
  idEventi: string[];
  maxParkingSpaces: number;

}


@Injectable({
  providedIn: 'root'
})
export class CarkParkService {

  constructor() { }
}
