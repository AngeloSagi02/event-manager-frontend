import {Component, Input} from '@angular/core';
import {ProgrammaEvento} from "../../../_services/api/v1/programmaEvento/programma-evento.service";
import {FormBuilder, Validators} from "@angular/forms";

@Component({
  selector: 'app-programma-evento-view',
  templateUrl: './programma-evento-view.component.html',
  styleUrls: ['./programma-evento-view.component.css']
})
export class ProgrammaEventoViewComponent {
  @Input() programmaEventoArray! : ProgrammaEvento[]

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  isLinear = false;

  constructor(private _formBuilder: FormBuilder) {}
}
}
