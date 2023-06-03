import { Injectable } from '@angular/core';

export interface User {
  id: string;
  username: string;
  password: string;
  nome: string;
  cognome: string;
  email: string;
  dataNascita: Date;
  città: string;
  userRoles: string[];
  status: boolean;
}
export interface Login{
  email:string
  password:string
}
export interface RecoveryPassword{
  email :string
}

export interface NuovaPassword{
  nuovaPassword:string
  confermaNuovaPassword:string
}

export interface Register{
  username: string;
  password: string;
  nome: string;
  cognome: string;
  email: string;
  dataNascita: string;  // Modificato in string per rappresentare la data nel formato desiderato
  città: string;
  userRoles?: string[];  // Reso opzionale

}
@Injectable({
  providedIn: 'root'
})

export class UtenteService {

  constructor() { }
}
