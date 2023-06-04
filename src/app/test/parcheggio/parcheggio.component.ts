import { Component } from '@angular/core';
import {TypeParcheggio} from "../../userForm/Parcheggi/parcheggio-form-New/parcheggio-form-new.component";
import {CarkParkService, CarPark} from "../../_services/api/v1/CarPark/cark-park.service";

@Component({
  selector: 'app-parcheggio',
  templateUrl: './parcheggio.component.html',
  styleUrls: ['./parcheggio.component.css']
})
export class ParcheggioComponent {

    protected readonly TypeParcheggio = TypeParcheggio;
    parcheggio: CarPark[] = [];

    constructor(private car : CarkParkService) {

        this.parcheggio.push(this.car.parcheggioEsempio());
    }

    invia() {
        console.log(this.parcheggio);
    }
}
