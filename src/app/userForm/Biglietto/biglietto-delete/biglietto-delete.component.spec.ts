import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoDeleteComponent } from './biglietto-delete.component';

describe('BigliettoDeleteComponent', () => {
  let component: BigliettoDeleteComponent;
  let fixture: ComponentFixture<BigliettoDeleteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoDeleteComponent]
    });
    fixture = TestBed.createComponent(BigliettoDeleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
