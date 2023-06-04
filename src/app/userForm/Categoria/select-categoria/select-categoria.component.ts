import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {Categoria} from "../../../_services/api/v1/categoria/categoria.service";

@Component({
  selector: 'app-select-categoria',
  templateUrl: './select-categoria.component.html',
  styleUrls: ['./select-categoria.component.css']
})

// seleziona una categoria

export class SelectCategoriaComponent {
 @Input() categorie! : Categoria[];


 // la categoria selezionata
 @Input() selected!: Categoria;
 @Output() selectedChange :EventEmitter<Categoria> = new EventEmitter<Categoria>();

    constructor() {

    }
    vai() {
        console.log(this.selected);
        console.log(this.selectedChange);
        this.selectedChange.emit(this.selected);
    }

    protected readonly console = console;

    emitSelected() {
        this.selectedChange.emit(this.selected);
    }
}
