import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgModel} from "@angular/forms";

@Component({
  selector: 'app-input-label',
  templateUrl: './input-label.component.html',
  styleUrls: ['./input-label.component.css']
})
export class InputLabelComponent {

  @Input() label! : string;
  @Input() dataInput!: string;
  @Output() dataInputChange = new EventEmitter<string>();



  eventChange() {
    console.log(this.dataInput);
    this.dataInputChange.emit(this.dataInput);
  }


}
