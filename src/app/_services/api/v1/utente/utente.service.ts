import { Injectable } from '@angular/core';
import {ABSapiService} from "../ABSApiService/absapi.service";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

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
export interface LoginIn{
  email:string
  password:string
}
export interface LoginOut{
  id:string
  userRoles: string[]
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

export class UtenteService extends ABSapiService{

  constructor(private http: HttpClient) {
    super("login", "admin/login/");
  }

  // todo verificare
  public inviaDatiAccesso(loginData : LoginIn) : Observable<LoginOut>{
    return this.http.post<LoginOut>(this.endPoint, loginData);
  }

  public isAdmin(loginOut : LoginOut) : boolean{
    let admin : boolean = false;
     loginOut.userRoles.find(
         cat => {
          if( cat === "ROLE_ADMIN"){
            admin = true;
            return;
          }
         }
    )
    return true;
  }




}
