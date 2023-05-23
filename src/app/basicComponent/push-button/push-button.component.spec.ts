import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PushButtonComponent } from './push-button.component';

describe('PushButtonComponent', () => {
  let component: PushButtonComponent;
  let fixture: ComponentFixture<PushButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PushButtonComponent]
    });
    fixture = TestBed.createComponent(PushButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
