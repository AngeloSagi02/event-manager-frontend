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
    const username = 'email';
    const password = 'password';

    // Codifica le credenziali in base64
    const encodedCredentials = btoa(`${username}:${password}`);
    const authRequest = req.clone({
      setHeaders: {
        Authorization: `Basic ${encodedCredentials}`
      }
    });

    // Prosegui con la richiesta modificata
    return next.handle(authRequest);
  }
}
