import { Injectable } from '@angular/core';
import {ABSapiService} from "../ABSApiService/absapi.service";

export interface ProgrammaEvento{

}

@Injectable({
  providedIn: 'root'
})
export class ProgrammaEventoService extends ABSapiService{

  constructor() {
    super("programma", "");

  }
}
