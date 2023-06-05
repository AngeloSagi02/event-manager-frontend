import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoDisponibilitaIdEventoGETComponent } from './biglietto-disponibilita-id-evento-get.component';

describe('BigliettoDisponibilitaIdEventoGETComponent', () => {
  let component: BigliettoDisponibilitaIdEventoGETComponent;
  let fixture: ComponentFixture<BigliettoDisponibilitaIdEventoGETComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoDisponibilitaIdEventoGETComponent]
    });
    fixture = TestBed.createComponent(BigliettoDisponibilitaIdEventoGETComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
