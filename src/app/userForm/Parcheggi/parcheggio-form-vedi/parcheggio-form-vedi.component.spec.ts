import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcheggioFormVediComponent } from './parcheggio-form-vedi.component';

describe('ParcheggioFormVediComponent', () => {
  let component: ParcheggioFormVediComponent;
  let fixture: ComponentFixture<ParcheggioFormVediComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParcheggioFormVediComponent]
    });
    fixture = TestBed.createComponent(ParcheggioFormVediComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
