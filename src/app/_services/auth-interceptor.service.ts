import { Injectable } from '@angular/core';
import {HttpEvent, HttpHandler, HttpRequest} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptorService {

  constructor() { }


  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // TODO autenticazione admin di prova

    console.log("Invio richiesta a " + req.url);
    console.log("body: ");
    console.log(req.body)

    const username = localStorage.getItem("username");
    const password = localStorage.getItem("password");

    if (username && password) {

    // Codifica le credenziali in base64
    const encodedCredentials = btoa(`${username}:${password}`);
    const authRequest = req.clone({
      setHeaders: {
        Authorization: `Basic ${encodedCredentials}`
      }
    });

      // Prosegui con la richiesta modificata
      return next.handle(authRequest);
  } else
    return next.handle(req);

  }
}
