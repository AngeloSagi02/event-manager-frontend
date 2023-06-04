import {Component, Input} from '@angular/core';
import {Recensione} from "../../../_services/api/v1/recensione/recensione.service";


@Component({
  selector: 'app-recensione-view',
  templateUrl: './recensione-view.component.html',
  styleUrls: ['./recensione-view.component.css']
})
export class RecensioneViewComponent {
  @Input() recensioneInput! : Recensione;
}
