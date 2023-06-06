import {Component, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import {Categoria} from "../../../_services/api/v1/categoria/categoria.service";
import { NgForm} from "@angular/forms";
import {MatCheckboxChange} from "@angular/material/checkbox";
import {DataInitializerServices} from "../../../_localServices/data-services.service";

@Component({
  selector: 'app-categoria-radio',
  templateUrl: './categoria-radio.component.html',
  styleUrls: ['./categoria-radio.component.css']
})
export class CategoriaRadioComponent {
    @ViewChild('categoriaRadio') categoriaRadioForm!: NgForm;

    protected catString : string[];
    @Input() categorie! : Categoria[]

   selectedCategorie! : Map<string, boolean>;
    @Output() selectedCategorieChange : EventEmitter<Map<string, boolean>> = new EventEmitter<Map<string, boolean>>();
    errorMessage : string ="" ;


    constructor(private data : DataInitializerServices) {
        this.catString = data.eventi.getCategorie();
        this.selectedCategorie = new Map<string, boolean>();
    }
    public selectCategorie(){
        const result : string[] = [];

        this.catString.forEach(
            value => {
                if (this.categoriaRadioForm.controls[value].value === true){
                   // result.push(value);
                    result.push(value);
                }
            }
        )
        console.log(result);
        return result;

    }

    cambioCheckbox($event: MatCheckboxChange, categoria: string) {
        if ($event.checked){
            this.selectedCategorie.set(categoria,true);
        }else
            this.selectedCategorie.delete(categoria);

        this.selectedCategorieChange.emit(this.selectedCategorie);
        console.log(this.selectedCategorie);
    }
}
