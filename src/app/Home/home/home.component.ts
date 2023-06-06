import { Component } from '@angular/core';
import {Categoria, CategoriaService} from "../../_services/api/v1/categoria/categoria.service";
import {DataInitializerServices} from "../../_localServices/data-services.service";
import {Evento} from "../../_localServices/eventi.service";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  protected eventi: Evento[];
  constructor( cat : CategoriaService, private data:DataInitializerServices){
    this.eventi = data.eventi.getAllEventi();
}


}
