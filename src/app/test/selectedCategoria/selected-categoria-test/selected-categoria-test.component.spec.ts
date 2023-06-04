import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedCategoriaTestComponent } from './selected-categoria-test.component';

describe('SelectedCategoriaTestComponent', () => {
  let component: SelectedCategoriaTestComponent;
  let fixture: ComponentFixture<SelectedCategoriaTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectedCategoriaTestComponent]
    });
    fixture = TestBed.createComponent(SelectedCategoriaTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
