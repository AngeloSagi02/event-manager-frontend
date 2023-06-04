import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecensioneTestComponent } from './recensione-test.component';

describe('RecensioneTestComponent', () => {
  let component: RecensioneTestComponent;
  let fixture: ComponentFixture<RecensioneTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RecensioneTestComponent]
    });
    fixture = TestBed.createComponent(RecensioneTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
