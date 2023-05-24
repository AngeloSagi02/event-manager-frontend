import { Injectable } from '@angular/core';
import {Utente} from "../_dao/utente";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class UtenteService {
  private uri:string = "https://projecteventi-default-rtdb.europe-west1.firebasedatabase.app/utenti";
  private newUser : string = this.uri+'/';

  constructor(private http: HttpClient) { }

  public getAllUtenti(){

  }

  public createNewUser(user: Utente){
    console.log("invio comando creazione nuovo utente")
    this.http.post(this.newUser,user).subscribe(
        data  =>{
      console.log(data);
    })
  }
}
