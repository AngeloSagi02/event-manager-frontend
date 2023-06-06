import {Component, Input} from '@angular/core';
import {LocationGoogleMaps} from "../../../_services/api/v1/location/location.service";
import {ApplicationService} from "../../../_services/programServices/application.service";
import {Evento} from "../../../_localServices/eventi.service";

@Component({
  selector: 'app-eventi-list-box',
  templateUrl: './eventi-list-box.component.html',
  styleUrls: ['./eventi-list-box.component.css']
})
export class EventiListBoxComponent {
  @Input() eventi! : Evento[];
  constructor(private app:ApplicationService) {


  }

}
