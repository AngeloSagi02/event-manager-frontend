import { Component } from '@angular/core';
import {Categoria, CategoriaService} from "../../../_services/api/v1/categoria/categoria.service";

@Component({
  selector: 'app-cerca-evento',
  templateUrl: './cerca-evento.component.html',
  styleUrls: ['./cerca-evento.component.css']
})
export class CercaEventoComponent {
  categorieArray!: Categoria[];

  constructor (private cat: CategoriaService){
    cat.getAllCategorie().subscribe(
        value => {
      this.categorieArray = value;
    })
  }

}
