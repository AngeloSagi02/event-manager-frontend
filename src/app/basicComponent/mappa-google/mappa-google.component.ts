import {Component, EventEmitter, Input, OnInit} from '@angular/core';
import {LocationGoogleMaps} from "../../_services/api/v1/location/location.service";

@Component({
  selector: 'app-mappa-google',
  templateUrl: './mappa-google.component.html',
  styleUrls: ['./mappa-google.component.css']
})
export class MappaGoogleComponent implements OnInit{
  protected mapId:string = "map"
  @Input() address! : string  ;
  @Input() viewAddress! : boolean;

  @Input() location! : LocationGoogleMaps

  private basicPosition: LocationGoogleMaps = {
    lat: -25.344,
    lng: 131.031 ,
  };

  private map! : google.maps.Map;
  constructor() {
    if (this.location){
      this.basicPosition = this.location;
    }

    //this.mapId = this.generateRandomString(10);
    console.log(this.mapId);
    console.log(this.map)
  }

  cercaIndirizzo() {
    codeAddress(this.map, this.address )
  }

  ngOnInit(): void {
    if (this.mapId)
      initMap(this.mapId).then(
          value => {
            this.map = value;
          }).then(
              value => {
                if (this.location??true){
                  codeAddress(this.map,this.address);
                }
      });
    else console.error("richiesto map id");



  }

}

function codeAddress(map : google.maps.Map, address : string) {
  const geocoder = new google.maps.Geocoder();
  console.log(address);
  geocoder.geocode( { 'address': address}, function(results, status) {
    console.log(results);
    if (status == 'OK') {
      if (results) {
        map.setCenter(results[0].geometry.location);
        console.log(results[0].geometry.location.toJSON());
      }
      if (results) {
        var marker = new google.maps.Marker({
          map: map,
          position: results[0].geometry.location
        });
      }
    } else {
      alert('Geocode was not successful for the following reason: ' + status);
    }
  });
}

async function initMap(mapId : string) {
console.log(mapId);
  const position = {lat: 41.9027835, lng: 12.4963655} // roma

  // Request libraries when needed, not in the script tag.
  // Short namespaces can be used.
  // @ts-ignore
  const { Map } = await google.maps.importLibrary("maps");

  let map = new Map(
      document.getElementById(mapId) as HTMLElement,
      {
        zoom: 15,
        center: position,
        mapId: '830b2732edb25c96',
        scrollwheel:false,

      }
  );
  return map;
}