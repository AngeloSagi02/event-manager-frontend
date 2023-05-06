import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
@Injectable({
  providedIn: 'root'
})

export class AuthService {
  urlLogin = "http://localhost:8080/login"
  constructor(private http: HttpClient) { }

  signIn(body: {}){
    return this.http.post(this.urlLogin, body)
  }
}
