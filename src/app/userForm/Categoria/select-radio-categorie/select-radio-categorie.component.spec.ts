import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectRadioCategorieComponent } from './select-radio-categorie.component';

describe('SelectRadioCategorieComponent', () => {
  let component: SelectRadioCategorieComponent;
  let fixture: ComponentFixture<SelectRadioCategorieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectRadioCategorieComponent]
    });
    fixture = TestBed.createComponent(SelectRadioCategorieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
