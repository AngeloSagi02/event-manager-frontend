import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {EventiManager} from "../../../eventi.service";
import {BackEndUriRepositoryService} from "../../back-end-uri-repository.service";
import {EventiUriService} from "../../eventi-uri.service";

@Injectable({
  providedIn: 'root'
})
export class SalvaEventiService {

  constructor(private http : HttpClient,
              private uri : EventiUriService) { }

  public async salva(eventi: EventiManager): Promise<boolean> {
    const eventiDaSalvare = eventi.getAllEventi();
    const promises = eventiDaSalvare.map(evento => {
      return this.http.post(this.uri.creaEvento(), evento).toPromise();
    });

    try {
      await Promise.all(promises);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

}
