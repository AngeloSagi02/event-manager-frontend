import { Injectable } from '@angular/core';
import {ABSapiService} from "../ABSApiService/absapi.service";

export interface ProgrammaEvento{
  id?:string,
  idEvento:string,
  dataInizioProgramma:string,
  durata:string,
  descrizione:string
}

@Injectable({
  providedIn: 'root'
})
export class ProgrammaEventoService extends ABSapiService{

  constructor() {
    super("programma", "");

  }
}
