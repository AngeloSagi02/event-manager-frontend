import { Injectable } from '@angular/core';
export interface CreaReview {
  idEvento: string;
  idUtente: string;
  numeroStelle: number;
  testo?: string;
}
export interface ModificaReview{
  numeroStelle: number;
  testo?: string;

}
@Injectable({
  providedIn: 'root'
})
export class RecensioneService {

  constructor() { }
}
