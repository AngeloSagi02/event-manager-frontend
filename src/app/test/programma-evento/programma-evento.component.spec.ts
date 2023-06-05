import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammaEventoComponent } from './programma-evento.component';

describe('ProgrammaEventoComponent', () => {
  let component: ProgrammaEventoComponent;
  let fixture: ComponentFixture<ProgrammaEventoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgrammaEventoComponent]
    });
    fixture = TestBed.createComponent(ProgrammaEventoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
