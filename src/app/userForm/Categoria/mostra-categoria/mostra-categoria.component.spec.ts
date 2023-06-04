import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostraCategoriaComponent } from './mostra-categoria.component';

describe('MostraCategoriaComponent', () => {
  let component: MostraCategoriaComponent;
  let fixture: ComponentFixture<MostraCategoriaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MostraCategoriaComponent]
    });
    fixture = TestBed.createComponent(MostraCategoriaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
