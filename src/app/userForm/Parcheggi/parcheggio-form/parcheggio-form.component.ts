import {Component, Input} from '@angular/core';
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
  constructor() {

  }

  protected readonly TypeParcheggio = TypeParcheggio;
}
