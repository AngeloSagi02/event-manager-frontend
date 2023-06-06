import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventiBoxComponent } from './eventi-box.component';

describe('EventiBoxComponent', () => {
  let component: EventiBoxComponent;
  let fixture: ComponentFixture<EventiBoxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventiBoxComponent]
    });
    fixture = TestBed.createComponent(EventiBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
