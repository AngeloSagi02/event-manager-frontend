import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcheggiComponent } from './parcheggi.component';

describe('ParcheggiComponent', () => {
  let component: ParcheggiComponent;
  let fixture: ComponentFixture<ParcheggiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParcheggiComponent]
    });
    fixture = TestBed.createComponent(ParcheggiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
