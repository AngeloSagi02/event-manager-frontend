import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecensioneViewComponent } from './recensione-view.component';

describe('RecensioneViewComponent', () => {
  let component: RecensioneViewComponent;
  let fixture: ComponentFixture<RecensioneViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RecensioneViewComponent]
    });
    fixture = TestBed.createComponent(RecensioneViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
