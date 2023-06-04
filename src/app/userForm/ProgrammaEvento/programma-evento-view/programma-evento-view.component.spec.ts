import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammaEventoViewComponent } from './programma-evento-view.component';

describe('ProgrammaEventoViewComponent', () => {
  let component: ProgrammaEventoViewComponent;
  let fixture: ComponentFixture<ProgrammaEventoViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgrammaEventoViewComponent]
    });
    fixture = TestBed.createComponent(ProgrammaEventoViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
