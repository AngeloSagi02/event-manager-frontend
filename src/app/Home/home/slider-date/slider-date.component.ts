import { Component } from '@angular/core';

@Component({
  selector: 'app-slider-date',
  templateUrl: './slider-date.component.html',
  styleUrls: ['./slider-date.component.css']
})
export class SliderDateComponent {
    input1: number=0;
    input2: number=365;

    data1 : string;
    data2 : string;

    constructor() {
        this.data1="";
        this.data2="";
        this.cambioValore();
    }

    formatLabel(value: number): string {
           const today = new Date();
           const futureDate = new Date(today.setDate(today.getDate() + value));

           const year = futureDate.getFullYear();
           const month = String(futureDate.getMonth() + 1).padStart(2, '0');
           const day = String(futureDate.getDate()).padStart(2, '0');

       return `${day}-${month}-${year}`;
       }

    cambioValore() {
       this.data1 = this.formatLabel(this.input1);
       this.data2 = this.formatLabel(this.input2);
    }
}
