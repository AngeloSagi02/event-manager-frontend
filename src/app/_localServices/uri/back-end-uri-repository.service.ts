import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BackEndUriRepositoryService {
  public readonly endpoint;
  constructor( endpoint :string) {
    this.endpoint=this.basicUri+endpoint;
  }

  private basicUri = "http://localhost:8080/"

  public getEndpoint(){
    return this.endpoint;
  }
}
