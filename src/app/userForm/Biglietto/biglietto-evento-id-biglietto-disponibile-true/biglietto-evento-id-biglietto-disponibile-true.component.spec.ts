import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoEventoIdBigliettoDisponibileTrueComponent } from './biglietto-evento-id-biglietto-disponibile-true.component';

describe('BigliettoEventoIdBigliettoDisponibileTrueComponent', () => {
  let component: BigliettoEventoIdBigliettoDisponibileTrueComponent;
  let fixture: ComponentFixture<BigliettoEventoIdBigliettoDisponibileTrueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoEventoIdBigliettoDisponibileTrueComponent]
    });
    fixture = TestBed.createComponent(BigliettoEventoIdBigliettoDisponibileTrueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
