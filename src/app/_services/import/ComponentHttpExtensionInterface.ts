import {HttpErrorResponse} from "@angular/common/http";

export  enum StatusApiOperation {LOADING, ERROR, VALID , UNVALID, NOOPERATION}
export interface errorInterface {
    code : number;
    message : string;

}
export interface ComponentHttpExtensionInterface {

   isLoading() :boolean;
   isError():boolean;

  setLoadingState():void;
  setValidState():void;
  setErrorState(error: HttpErrorResponse):void;



}
