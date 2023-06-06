import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AggregatiPageComponent } from './aggregati-page.component';

describe('AggregatiPageComponent', () => {
  let component: AggregatiPageComponent;
  let fixture: ComponentFixture<AggregatiPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AggregatiPageComponent]
    });
    fixture = TestBed.createComponent(AggregatiPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
