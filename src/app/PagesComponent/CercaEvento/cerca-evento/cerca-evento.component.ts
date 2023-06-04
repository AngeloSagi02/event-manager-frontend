import { Component } from '@angular/core';
import {Categoria, CategoriaService} from "../../../_services/api/v1/categoria/categoria.service";

@Component({
  selector: 'app-cerca-evento',
  templateUrl: './cerca-evento.component.html',
  styleUrls: ['./cerca-evento.component.css']
})
export class CercaEventoComponent {
  categorieArray!: Categoria[];
  categorieSelectedMap: Map<string, Categoria>;

  constructor (private cat: CategoriaService){
    this.categorieSelectedMap = new Map<string, Categoria>();
    cat.getAllCategorie().subscribe(
        value => {
      this.categorieArray = value;
    })
  }

  vai() {
    console.log(Array.from(this.categorieSelectedMap.values()));
  }
}
