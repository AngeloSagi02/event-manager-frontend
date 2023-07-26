import {Component, EventEmitter, Input, Output} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable} from "rxjs";
import {ErrorDialogComponent} from "../messageDialog/error-dialog/error-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-delete-button',
  templateUrl: './delete-button.component.html',
  styleUrls: ['./delete-button.component.css']
})
export class DeleteButtonComponent {
  @Input() textButton : string;
 @Output() deleteSucces: EventEmitter<any> = new EventEmitter();
 @Output() deleteUnsuccess: EventEmitter<any> = new EventEmitter();

 @Input() deleteObserver : Observable<any> | undefined;

  constructor(public dialog : MatDialog,
              private http : HttpClient) {
    this.textButton = "Cancella"
  }



  onClick() {

        this.http.get<Object>("http://localhost:8080/ciao").subscribe(
            value => {
                this.deleteSucces.emit(value);
            },
            error=>{
                this.openErrorDialog(error);
                this.deleteUnsuccess.emit(error);
            }
        )
  }

    openErrorDialog(error :HttpErrorResponse) {
        this.dialog.open(ErrorDialogComponent,{
            data:{
                errorVal : error
            },
        })

    }





}
