import {Component, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import {Categoria} from "../../_services/api/v1/categoria/categoria.service";
import { NgForm} from "@angular/forms";
import {MatCheckboxChange} from "@angular/material/checkbox";

@Component({
  selector: 'app-categoria-radio',
  templateUrl: './categoria-radio.component.html',
  styleUrls: ['./categoria-radio.component.css']
})
export class CategoriaRadioComponent {
    @ViewChild('categoriaRadio') categoriaRadioForm!: NgForm;

    @Input() categorie! : Categoria[]

    @Input() selectedCategorie! : Map<string, Categoria>;
    @Output() selectedCategorieChange : EventEmitter<Map<string, Categoria>> = new EventEmitter<Map<string, Categoria>>();
    errorMessage : string ="";


    public selectCategorie(){
        const result : Categoria[] = [];

        this.categorie.forEach(
            value => {
                if (this.categoriaRadioForm.controls[value.id].value === true){
                    result.push(value);
                }
            }
        )
        console.log(result);
        return result;

    }

    cambioCheckbox($event: MatCheckboxChange, categoria: Categoria) {
        if ($event.checked){
            this.selectedCategorie.set(categoria.id,categoria);
        }else
            this.selectedCategorie.delete(categoria.id);
        this.selectedCategorieChange.emit(this.selectedCategorie);
        console.log(this.selectedCategorie);
    }
}
