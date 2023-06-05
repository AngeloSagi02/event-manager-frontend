import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestMainPageComponent } from './test-main-page.component';

describe('TestMainPageComponent', () => {
  let component: TestMainPageComponent;
  let fixture: ComponentFixture<TestMainPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestMainPageComponent]
    });
    fixture = TestBed.createComponent(TestMainPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
