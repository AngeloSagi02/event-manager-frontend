import { Component } from '@angular/core';
import {Categoria, CategoriaService} from "../../../_services/api/v1/categoria/categoria.service";
import {Observable} from "rxjs";

@Component({
  selector: 'app-admin-categoria',
  templateUrl: './admin-categoria.component.html',
  styleUrls: ['./admin-categoria.component.css']
})
export class AdminCategoriaComponent {
    protected value : Categoria[] |undefined = undefined;
  constructor(protected readonly categoriaService: CategoriaService) {

    console.log(categoriaService.getAllCategorie().subscribe(
        value => {
        this.value = value;
        },
        error => {
            console.error(error);
        }
    ));
  }

    categoriaCancellataSuccesso(event: Event, categoria : Categoria) {
        this.value=this.value?.filter( item => item !== categoria);
    }
}
