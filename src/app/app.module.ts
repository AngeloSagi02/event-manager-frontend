import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppComponent } from './app.component';
import {TestModuleModule} from "./test/test-module.module";

@NgModule({
  declarations: [
  AppComponent
  ],
  imports: [
    BrowserModule,
    TestModuleModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
