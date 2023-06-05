import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammaEventoListComponent } from './programma-evento-list.component';

describe('ProgrammaEventoListComponent', () => {
  let component: ProgrammaEventoListComponent;
  let fixture: ComponentFixture<ProgrammaEventoListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgrammaEventoListComponent]
    });
    fixture = TestBed.createComponent(ProgrammaEventoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
