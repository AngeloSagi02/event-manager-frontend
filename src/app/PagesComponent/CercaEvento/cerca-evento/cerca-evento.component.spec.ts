import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CercaEventoComponent } from './cerca-evento.component';

describe('CercaEventoComponent', () => {
  let component: CercaEventoComponent;
  let fixture: ComponentFixture<CercaEventoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CercaEventoComponent]
    });
    fixture = TestBed.createComponent(CercaEventoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
