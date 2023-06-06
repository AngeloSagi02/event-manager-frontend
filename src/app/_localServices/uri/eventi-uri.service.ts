import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Evento} from "../eventi.service";
import {BackEndUriRepositoryService} from "./back-end-uri-repository.service";
import {Observable} from "rxjs";
import {error} from "@angular/compiler-cli/src/transformers/util";
import any = jasmine.any;



@Injectable({
  providedIn: 'root'
})
export class EventiUriService extends BackEndUriRepositoryService{

  constructor() {
    super("evento");
  }

  public creaEvento(){
    return this.getEndpoint();
  }
  public getEvento(id : string){
    return this.getEndpoint()+id;
  }

  public modificaEvento(id: string){
    return this.getEndpoint()+id;
  }
  public deletaEvento(id: string){
    return this.getEndpoint()+id;
  }



}
