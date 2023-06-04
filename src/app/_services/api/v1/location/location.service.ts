import { Injectable } from '@angular/core';

export interface LocationGoogleMaps{
  lat:number
  lng:number
}
@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor() { }
}
