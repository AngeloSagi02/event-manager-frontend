import { Injectable } from '@angular/core';
import {EventiManager} from "./eventi.service";

@Injectable({
  providedIn: 'root'
})
export class DataInitializerServices {
  public eventi : EventiManager;

  constructor() {
    this.eventi = new EventiManager();
    this.eventi.initEventi();
  }



}
