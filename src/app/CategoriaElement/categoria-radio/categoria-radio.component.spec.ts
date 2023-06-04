import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriaRadioComponent } from './categoria-radio.component';

describe('CategoriaRadioComponent', () => {
  let component: CategoriaRadioComponent;
  let fixture: ComponentFixture<CategoriaRadioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategoriaRadioComponent]
    });
    fixture = TestBed.createComponent(CategoriaRadioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
