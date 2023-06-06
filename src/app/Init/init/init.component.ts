import { Component } from '@angular/core';
import {InitService} from "../../_services/programServices/init.service";

@Component({
  selector: 'app-init',
  templateUrl: './init.component.html',
  styleUrls: ['./init.component.css']
})
export class InitComponent {
    constructor(private initS : InitService) {

    }

    reset() {
        localStorage.clear();
        sessionStorage.clear();
        console.log("cancellati");
    }

    init(){
this.initS.initEventi();
    }
}
