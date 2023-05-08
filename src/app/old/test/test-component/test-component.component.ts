import {Component, Input, ViewChild} from '@angular/core';
import {HttpRestService} from "../../services/http-rest.service";
import {NgForm} from "@angular/forms";
import {Router} from "@angular/router";

@Component({
  selector: 'app-test-component',
  templateUrl: './test-component.component.html',
  styleUrls: ['./test-component.component.css']
})
export class TestComponentComponent {
  public modificaEnabled:Boolean;
 @ViewChild('idTestingForm') idTestingForm!: NgForm;




  constructor(private router: Router, private http : HttpRestService){
    this.modificaEnabled= false;
  }


  GetHttp() {
    console.log(this.idTestingForm);
    this.router.navigate([`test/${this.idTestingForm.form.value['id']}`]) ;
  }
}
