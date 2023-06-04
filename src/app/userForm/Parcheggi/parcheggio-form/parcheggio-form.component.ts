import {Component, Input} from '@angular/core';
import {CarPark} from "../../../_services/api/v1/CarPark/cark-park.service";
export enum TypeParcheggio {
  NEW,
  CHANGE,
  SHORT,
  VIEW
}

@Component({
  selector: 'app-parcheggio-form',
  templateUrl: './parcheggio-form.component.html',
  styleUrls: ['./parcheggio-form.component.css']
})
export class ParcheggioFormComponent {
   @Input() type! : TypeParcheggio;
   @Input() parcheggio! : CarPark;


  protected readonly TypeParcheggio = TypeParcheggio;

  parcheggioInvia() {
    console.log(this.parcheggio);
  }
}
