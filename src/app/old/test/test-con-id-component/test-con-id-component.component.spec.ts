import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestConIdComponentComponent } from './test-con-id-component.component';

describe('TestConIdComponentComponent', () => {
  let component: TestConIdComponentComponent;
  let fixture: ComponentFixture<TestConIdComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestConIdComponentComponent]
    });
    fixture = TestBed.createComponent(TestConIdComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
