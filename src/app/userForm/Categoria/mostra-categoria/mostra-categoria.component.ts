import {Component, Input} from '@angular/core';
import {Categoria} from "../../../_services/api/v1/categoria/categoria.service";

@Component({
  selector: 'app-mostra-categoria',
  templateUrl: './mostra-categoria.component.html',
  styleUrls: ['./mostra-categoria.component.css']
})
// mostra un categoria senza possibilità di modificarla
export class MostraCategoriaComponent {
  @Input() categoria! : Categoria;

}
