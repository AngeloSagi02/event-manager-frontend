import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Categoria} from "../categoria/categoria.service";
import {ABSapiService} from "../ABSApiService/absapi.service";
import {Observable} from "rxjs";

export interface Biglietto {
  id: string;
  idEvent: string;
  data: Date;
  location: string;     //Nel backend è di tipo GeoJsonPoint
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
  data : Date;    //Per ora l'ho inserita, anche perché un evento può avere più date
  // location: string;      //Attualmente non inserita, ma non avrebbe senso metterla solo nella modifica e non nella creazione
  numeroBiglietti : number;
  prezzo : number | null;
}

export interface ModificaBiglietto{
  data : Date;    //Per ora l'ho inserita, anche perché un evento può avere più date
  prezzo : number | null;
  location: string;     //Nel backend è di tipo GeoJsonPoint
  idUtente : string | null;   //Possibile che non ci sia un utente prenotato relativo al biglietto modificato
}

@Injectable({
  providedIn: 'root'
})
export class BigliettoService extends ABSapiService{

  constructor(private http: HttpClient) {
    super("biglietto" , "admin/biglietto");
  }
  public getBiglietto(biglietto: Biglietto): Observable <Biglietto> {
    const uri = this.endPoint;
    return this.http.get<Biglietto>(uri + biglietto.id);
  }

  public cancellaBiglietto(biglietto: Biglietto) : Observable<Object>{
    return this.http.delete(this.endPoint+ biglietto.id);
  }
  public cancellaBigliettoAdmin(biglietto: Biglietto) : Observable<Object>{
    return this.http.delete(this.endPointAdmin+ biglietto.id);
  }

  public modificaBiglietto(biglietto: Biglietto) : Observable<any>{
    return this.http.put(this.endPointAdmin+biglietto.id, biglietto);
  }
 }
