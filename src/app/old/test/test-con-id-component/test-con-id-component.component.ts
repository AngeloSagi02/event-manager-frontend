import {Component, Input, OnInit} from '@angular/core';
import {NgForm} from "@angular/forms";
import {ActivatedRoute} from "@angular/router";
import {HttpRestService} from "../../services/http-rest.service";

@Component({
  selector: 'app-test-con-id-component',
  templateUrl: './test-con-id-component.component.html',
  styleUrls: ['./test-con-id-component.component.css']
})
export class TestConIdComponentComponent implements  OnInit {
  @Input('testConIdForm') testIDForm! : NgForm
  private Url : String = "test/";

  private validIdUrl:Boolean = false // se vero deve caricare il get dell id altrimenti fa nuovo oggetto

  constructor(private Route : ActivatedRoute, private data: HttpRestService) {

  }
  onSubmit() {

  }

  ngOnInit(): void {
    console.log("sono stato creato");
    if (this.Route.snapshot.paramMap.has("id")){
      this.validIdUrl=true;
    }
    this.getHttpData();
  }

  private getHttpData(){
    if(this.validIdUrl){
      this.data.get(this.Url + this.Route.snapshot.paramMap.get("id")!).subscribe(
          (data:any)=>{
            console.log(data);
          }
      );
    }
  }
}
