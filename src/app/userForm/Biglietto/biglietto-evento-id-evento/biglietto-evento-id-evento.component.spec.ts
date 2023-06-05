import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoEventoIdEventoComponent } from './biglietto-evento-id-evento.component';

describe('BigliettoEventoIdEventoComponent', () => {
  let component: BigliettoEventoIdEventoComponent;
  let fixture: ComponentFixture<BigliettoEventoIdEventoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoEventoIdEventoComponent]
    });
    fixture = TestBed.createComponent(BigliettoEventoIdEventoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
