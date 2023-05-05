import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class MongoDBService {
  constructor(private http: HttpClient) { }

  insertUser(url: string, body:any){
    return this.http.post(url,body)
  }
}
