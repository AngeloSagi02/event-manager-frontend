import { TestBed } from '@angular/core/testing';

import { CarkParkService } from './cark-park.service';

describe('CarkParkService', () => {
  let service: CarkParkService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarkParkService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
