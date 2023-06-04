import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcheggiSelezionaComponent } from './parcheggi-seleziona.component';

describe('ParcheggiSelezionaComponent', () => {
  let component: ParcheggiSelezionaComponent;
  let fixture: ComponentFixture<ParcheggiSelezionaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParcheggiSelezionaComponent]
    });
    fixture = TestBed.createComponent(ParcheggiSelezionaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
