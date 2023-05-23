import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteButtonTestingComponent } from './delete-button-testing.component';

describe('DeleteButtonTestingComponent', () => {
  let component: DeleteButtonTestingComponent;
  let fixture: ComponentFixture<DeleteButtonTestingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteButtonTestingComponent]
    });
    fixture = TestBed.createComponent(DeleteButtonTestingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
