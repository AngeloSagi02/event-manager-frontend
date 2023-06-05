import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoPrenotaIdBigliettoPostComponent } from './biglietto-prenota-id-biglietto-post.component';

describe('BigliettoPrenotaIdBigliettoPostComponent', () => {
  let component: BigliettoPrenotaIdBigliettoPostComponent;
  let fixture: ComponentFixture<BigliettoPrenotaIdBigliettoPostComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoPrenotaIdBigliettoPostComponent]
    });
    fixture = TestBed.createComponent(BigliettoPrenotaIdBigliettoPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
