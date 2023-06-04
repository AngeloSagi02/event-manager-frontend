import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcheggioFormNewComponent } from './parcheggio-form-new.component';

describe('ParcheggioFormComponent', () => {
  let component: ParcheggioFormNewComponent;
  let fixture: ComponentFixture<ParcheggioFormNewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParcheggioFormNewComponent]
    });
    fixture = TestBed.createComponent(ParcheggioFormNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
