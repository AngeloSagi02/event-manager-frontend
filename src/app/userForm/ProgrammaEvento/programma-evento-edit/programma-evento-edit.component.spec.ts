import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammaEventoEditComponent } from './programma-evento-edit.component';

describe('ProgrammaEventoEditComponent', () => {
  let component: ProgrammaEventoEditComponent;
  let fixture: ComponentFixture<ProgrammaEventoEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgrammaEventoEditComponent]
    });
    fixture = TestBed.createComponent(ProgrammaEventoEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
