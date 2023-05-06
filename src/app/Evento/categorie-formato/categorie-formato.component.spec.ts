import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorieFormatoComponent } from './categorie-formato.component';

describe('CategorieFormatoComponent', () => {
  let component: CategorieFormatoComponent;
  let fixture: ComponentFixture<CategorieFormatoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategorieFormatoComponent]
    });
    fixture = TestBed.createComponent(CategorieFormatoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
