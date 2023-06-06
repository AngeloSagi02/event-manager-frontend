import { TestBed } from '@angular/core/testing';

import { GetEventiService } from './get-eventi.service';

describe('GetEventiService', () => {
  let service: GetEventiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetEventiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
