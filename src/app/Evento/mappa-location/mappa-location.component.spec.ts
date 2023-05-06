import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MappaLocationComponent } from './mappa-location.component';

describe('MappaLocationComponent', () => {
  let component: MappaLocationComponent;
  let fixture: ComponentFixture<MappaLocationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MappaLocationComponent]
    });
    fixture = TestBed.createComponent(MappaLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
