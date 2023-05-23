import {Component, ElementRef} from '@angular/core';
import {FormGroup} from "@angular/forms";

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {

  constructor(private elementRef: ElementRef) {}  //BACKGROUND COLOR
  formRegistrazione: FormGroup | undefined;
  ngAfterViewInit() {
    this.elementRef.nativeElement.ownerDocument
        .body.style.backgroundColor = '#4EC353';
  }

}
