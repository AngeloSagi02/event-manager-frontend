import {Component, Input} from '@angular/core';
import {CarPark} from "../../../_services/api/v1/CarPark/cark-park.service";
export enum TypeParcheggio {
  NEW,
  CHANGE,
  SHORT,
  VIEW
}

@Component({
  selector: 'app-parcheggio-form-New',
  templateUrl: './parcheggio-form-new.component.html',
  styleUrls: ['./parcheggio-form-new.component.css']
})
export class ParcheggioFormNewComponent {
   @Input() type! : TypeParcheggio;
   @Input() parcheggio! : CarPark;


  protected readonly TypeParcheggio = TypeParcheggio;

  parcheggioInvia() {
    console.log(this.parcheggio);
  }
}
