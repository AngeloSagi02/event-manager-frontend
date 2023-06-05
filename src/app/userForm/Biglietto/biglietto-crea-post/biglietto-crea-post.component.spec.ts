import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BigliettoCreaPOSTComponent } from './biglietto-crea-post.component';

describe('BigliettoCreaPOSTComponent', () => {
  let component: BigliettoCreaPOSTComponent;
  let fixture: ComponentFixture<BigliettoCreaPOSTComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BigliettoCreaPOSTComponent]
    });
    fixture = TestBed.createComponent(BigliettoCreaPOSTComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
