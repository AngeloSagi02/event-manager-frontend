import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ABSapiService} from "../ABSApiService/absapi.service";
import {Observable} from "rxjs";
import {LoginIn, LoginOut} from "../utente/utente.service";
export interface Recensione {
  id?:string
  idEvento: string;
  idUtente: string;
  nomeCognome:string;
  numeroStelle: number;
  testo?: string;
}
export interface ModificaReview{
  numeroStelle: number;
  testo?: string;
}
@Injectable({
  providedIn: 'root'
})
export class RecensioneService extends ABSapiService{
  constructor(private http: HttpClient) {
    super("recensione", "");
  }

  public salvaNuovaRecensione(recensione : Recensione) : Observable<object>{
    return this.http.post<object>(this.endPoint, recensione);
  }



}
