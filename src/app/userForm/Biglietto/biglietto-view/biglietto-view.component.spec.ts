import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoViewComponent } from './biglietto-view.component';

describe('BigliettoViewComponent', () => {
  let component: BigliettoViewComponent;
  let fixture: ComponentFixture<BigliettoViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoViewComponent]
    });
    fixture = TestBed.createComponent(BigliettoViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
