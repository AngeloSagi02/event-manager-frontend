import {ComponentHttpExtensionInterface, errorInterface, StatusApiOperation} from "./ComponentHttpExtensionInterface";
import {HttpErrorResponse} from "@angular/common/http";

export class ComponentHttpExtension implements ComponentHttpExtensionInterface{

  private statusApiOperation : StatusApiOperation;
  private errorObj   : errorInterface;

  constructor() {
    this.statusApiOperation = StatusApiOperation.NOOPERATION;
    this.errorObj ={
      code:0,
      message:""
    }
  }
  isError(): boolean {
    return StatusApiOperation.ERROR == this.statusApiOperation;
  }

  isLoading(): boolean {
    return this.statusApiOperation == StatusApiOperation.LOADING;
  }

  setErrorState(error: HttpErrorResponse): void {
    this.errorObj = {
      code:error.status,
      message: error.message
    };

  }

  setLoadingState(): void {
    this.statusApiOperation = StatusApiOperation.LOADING;
  }

  setValidState(): void {
    this.statusApiOperation = StatusApiOperation.VALID;
  }
}
