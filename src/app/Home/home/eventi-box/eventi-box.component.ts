import {Component, Input} from '@angular/core';

import {Evento} from "../../../_localServices/eventi.service";

// lista degli eventi risultato della ricerca
@Component({
  selector: 'app-eventi-box',
  templateUrl: './eventi-box.component.html',
  styleUrls: ['./eventi-box.component.css']
})
export class EventiBoxComponent {

  @Input() evento!: Evento
}
