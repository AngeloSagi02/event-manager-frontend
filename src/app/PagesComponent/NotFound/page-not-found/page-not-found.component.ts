import { Component } from '@angular/core';
import {HomeComponent} from "../../../test/home/home.component";

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrls: ['./page-not-found.component.css']
})
export class PageNotFoundComponent {

    protected readonly HomeComponent = HomeComponent;
}
