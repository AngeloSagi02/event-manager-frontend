import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcheggioFormComponent } from './parcheggio-form.component';

describe('ParcheggioFormComponent', () => {
  let component: ParcheggioFormComponent;
  let fixture: ComponentFixture<ParcheggioFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParcheggioFormComponent]
    });
    fixture = TestBed.createComponent(ParcheggioFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
