import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HttpRestService {
  private url: String = "http://localhost:8080"
  private username:String ='';
  private password:String ='';

  constructor(private http: HttpClient) {
  }

  public setAuthentication = (username: string, password: string): void => {
    localStorage.setItem('username', JSON.stringify(username));
    localStorage.setItem('password', JSON.stringify(password));
  }
  private getAuthentication(){
       this.username= JSON.parse(localStorage.getItem('username')!);
      this.password=JSON.parse(localStorage.getItem('password')!);
  }


  get(endpoint: string) {
    this.getAuthentication();
    console.log(`${this.url}/${endpoint}`);
    console.log(this.username,this.password);
    return this.http.get(`${this.url}/${endpoint}`, this.authHeader());


  }

  private authHeader()  {
    let h =
    {headers: new HttpHeaders(
       {'Content-Type': 'application/json',
        'Authorization' : 'Basic '+btoa(this.username + ':' + this.password)
       }
       )};

    console.log(h);
    return h;
    }

}




