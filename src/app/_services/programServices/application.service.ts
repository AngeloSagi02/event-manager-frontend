import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  constructor() { }


  // salva l'autenticazione nel local storage
  setAutenticazione(email: string, password: string){
    localStorage.setItem("username", email);
    localStorage.setItem("password", password);
  }

  setIdUtente (id: string){
    localStorage.setItem("user-id",id);
  }

  logOut(){
    localStorage.removeItem("username");
    localStorage.removeItem("password")
    localStorage.removeItem("user-id");
  }


}
