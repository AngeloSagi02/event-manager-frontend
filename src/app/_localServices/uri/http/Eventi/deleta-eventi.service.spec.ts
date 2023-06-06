import { TestBed } from '@angular/core/testing';

import { DeletaEventiService } from './deleta-eventi.service';

describe('DeletaEventiService', () => {
  let service: DeletaEventiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeletaEventiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
