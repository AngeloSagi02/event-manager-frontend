import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-push-button',
  templateUrl: './push-button.component.html',
  styleUrls: ['./push-button.component.css']
})
export class PushButtonComponent {
  @Input() testoBottone: string;

  constructor() {
    this.testoBottone="testo da definire";
  }
}
