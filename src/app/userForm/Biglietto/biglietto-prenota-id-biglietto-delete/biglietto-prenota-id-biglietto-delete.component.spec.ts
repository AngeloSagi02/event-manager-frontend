import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoPrenotaIdBigliettoDELETEComponent } from './biglietto-prenota-id-biglietto-delete.component';

describe('BigliettoPrenotaIdBigliettoDELETEComponent', () => {
  let component: BigliettoPrenotaIdBigliettoDELETEComponent;
  let fixture: ComponentFixture<BigliettoPrenotaIdBigliettoDELETEComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoPrenotaIdBigliettoDELETEComponent]
    });
    fixture = TestBed.createComponent(BigliettoPrenotaIdBigliettoDELETEComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
