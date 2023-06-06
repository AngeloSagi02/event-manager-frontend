import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventiListBoxComponent } from './eventi-list-box.component';

describe('EventiListBoxComponent', () => {
  let component: EventiListBoxComponent;
  let fixture: ComponentFixture<EventiListBoxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventiListBoxComponent]
    });
    fixture = TestBed.createComponent(EventiListBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
