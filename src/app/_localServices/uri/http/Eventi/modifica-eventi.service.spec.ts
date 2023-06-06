import { TestBed } from '@angular/core/testing';

import { ModificaEventiService } from './modifica-eventi.service';

describe('ModificaEventiService', () => {
  let service: ModificaEventiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModificaEventiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
