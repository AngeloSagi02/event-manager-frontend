import {Component, ViewChild} from '@angular/core';
import {MatDatepicker} from "@angular/material/datepicker";

@Component({
  selector: 'app-programma',
  templateUrl: './programma.component.html',
  styleUrls: ['./programma.component.css']
})
export class ProgrammaComponent {
  @ViewChild(MatDatepicker) datepicker!: MatDatepicker<Date>;
}
