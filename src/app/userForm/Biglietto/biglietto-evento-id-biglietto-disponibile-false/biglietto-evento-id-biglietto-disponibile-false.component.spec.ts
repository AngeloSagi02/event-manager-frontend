import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoEventoIdBigliettoDisponibileFalseComponent } from './biglietto-evento-id-biglietto-disponibile-false.component';

describe('BigliettoEventoIdBigliettoDisponibileFalseComponent', () => {
  let component: BigliettoEventoIdBigliettoDisponibileFalseComponent;
  let fixture: ComponentFixture<BigliettoEventoIdBigliettoDisponibileFalseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoEventoIdBigliettoDisponibileFalseComponent]
    });
    fixture = TestBed.createComponent(BigliettoEventoIdBigliettoDisponibileFalseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
