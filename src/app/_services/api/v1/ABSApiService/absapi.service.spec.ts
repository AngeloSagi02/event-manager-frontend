import { TestBed } from '@angular/core/testing';

import { ABSapiService } from './absapi.service';

describe('ABSapiService', () => {
  let service: ABSapiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ABSapiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
