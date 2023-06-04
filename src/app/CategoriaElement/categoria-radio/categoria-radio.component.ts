import { Component, Input, ViewChild} from '@angular/core';
import {Categoria} from "../../_services/api/v1/categoria/categoria.service";
import { NgForm} from "@angular/forms";

@Component({
  selector: 'app-categoria-radio',
  templateUrl: './categoria-radio.component.html',
  styleUrls: ['./categoria-radio.component.css']
})
export class CategoriaRadioComponent {
    @ViewChild('categoriaRadio') categoriaRadioForm!: NgForm;

    @Input() categorie! : Categoria[];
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

}
