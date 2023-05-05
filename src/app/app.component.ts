import { Component } from '@angular/core';
import {MongoDBService} from "./services/mongo-db.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Eventi FrontEnd';

  constructor(private mongo: MongoDBService) {

    this.mongo.insertUser("http://localhost:8080/auth/register", {
      username:"prova",
      password:"prova",
      nome:"pasq",
      cognome:"pasq",
      DataNascita:"26-01-2002",
      città:"Benevento",
      email:"angelo.saginario02@gmail.com",
      userRoles:["ROLE_ADMIN"]
    }).subscribe(data=>{
      console.log(data)
    })
  }
}
