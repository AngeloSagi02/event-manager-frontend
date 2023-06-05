import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent } from './biglietto-prenotazione-evento-id-evento-utente-id-utente.component';

describe('BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent', () => {
  let component: BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent;
  let fixture: ComponentFixture<BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent]
    });
    fixture = TestBed.createComponent(BigliettoPrenotazioneEventoIdEventoUtenteIdUtenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
