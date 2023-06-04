import {Component, EventEmitter} from '@angular/core';
import {Categoria} from "../../../_services/api/v1/categoria/categoria.service";

@Component({
  selector: 'app-selected-categoria-test',
  templateUrl: './selected-categoria-test.component.html',
  styleUrls: ['./selected-categoria-test.component.css']
})
export class SelectedCategoriaTestComponent {
  protected test:Categoria[] = [];
  protected categoriaSelezionata : Categoria;
  constructor() {
    this.test.push({
      id: "a1",
      nomeCategoria:"Arte"
    });
    this.test.push({
      id: "a2",
      nomeCategoria:"Filosofia"
    });

    this.categoriaSelezionata = this.test[0];
  }

  log() {
    console.log(this.categoriaSelezionata);
  }
}
