import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecensioneListaComponent } from './recensione-lista.component';

describe('RecensioneListaComponent', () => {
  let component: RecensioneListaComponent;
  let fixture: ComponentFixture<RecensioneListaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RecensioneListaComponent]
    });
    fixture = TestBed.createComponent(RecensioneListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
