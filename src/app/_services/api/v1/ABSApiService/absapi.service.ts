import { Injectable } from '@angular/core';

export abstract class ABSapiService {
  private host = "http://localhost:8080/api/v1/";
  private _endPoint : string;
  private _endPointAdmin : string;
  constructor(endPoint : string, endPointAdmin : string) {
    this._endPoint = this.generateEndpoint(endPoint);
    this._endPointAdmin = this.generateEndpoint(endPointAdmin);
  }
  public getHost(): string{
    return this.host;
  }

  public generateEndpoint(localPath: string):string{
    return `${this.getHost()}${localPath}`;
  }


  get endPoint(): string {
    return this._endPoint;
  }

  get endPointAdmin(): string {
    return this._endPointAdmin;
  }
}
