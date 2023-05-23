import {Component, EventEmitter, Input, Output} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";

@Component({
  selector: 'app-delete-button',
  templateUrl: './delete-button.component.html',
  styleUrls: ['./delete-button.component.css']
})
export class DeleteButtonComponent {
  @Input() textButton : string
  @Input() deleteUri : string | undefined;
 @Output() deleteSucces = new EventEmitter();
 @Output() deleteUnsuccess = new EventEmitter();
  public errorMessage : string
  private error: HttpErrorResponse | undefined;
  public showErrorMessage;
  constructor(private http: HttpClient) {
    this.textButton = "Cancella"
    this.deleteUri = undefined;
    this.errorMessage = "";
    this.showErrorMessage = false;
  }

  onClick() {
    this.deleteHttpClient();
  }
  private setErrorMessage() {
    this.errorMessage= this.error!.message;
    this.showErrorMessage = true;
  }
  private deleteHttpClient() {


    if (this.deleteUri) {

    this.http.delete(this.deleteUri).subscribe(
        data =>{
          console.log(" CANCELLAZIONE di " + this.deleteUri + " riuscita");
          console.log(data);
          this.deleteSucces.emit();
        },
        error=> {
          console.log(" CANCELLAZIONE di " + this.deleteUri + " non riuscita");
          console.log(error);
          this.error= error;
         this.setErrorMessage();
         this.deleteUnsuccess.emit();
        }

    )
  }else
    console.error("MANCA URI PER CANCELLARE");
  }

}
