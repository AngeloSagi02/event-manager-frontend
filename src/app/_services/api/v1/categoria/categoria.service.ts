import { Injectable } from '@angular/core';
import {ABSapiService} from "../ABSApiService/absapi.service";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

export interface Categoria {
  id : string
  nomeCategoria: string
}


@Injectable({
  providedIn: 'root'
})
export class CategoriaService extends ABSapiService{

  constructor(private http: HttpClient) {
    super("categoria", "admin/categoria/");
  }



  public getAllCategorie(): Observable<Categoria[]> {
    const uri = super.endPoint;
    return this.http.get<Categoria[]>(uri);
  }
  

  public cancellaCategoria(categoria : Categoria):Observable<Object>{
    return this.http.delete(this.endPointAdmin+categoria.id);
  }

  private categoriaId(categoria : Categoria): string{
    return categoria.id;
  }

  public modificaCategoria(categoria: Categoria) : Observable<any>{
    return this.http.put(this.endPointAdmin+this.categoriaId(categoria), categoria);
  }
}
