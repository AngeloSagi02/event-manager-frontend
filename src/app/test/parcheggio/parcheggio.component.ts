import { Component } from '@angular/core';
import {TypeParcheggio} from "../../userForm/Parcheggi/parcheggio-form/parcheggio-form.component";

@Component({
  selector: 'app-parcheggio',
  templateUrl: './parcheggio.component.html',
  styleUrls: ['./parcheggio.component.css']
})
export class ParcheggioComponent {

    protected readonly TypeParcheggio = TypeParcheggio;
}
