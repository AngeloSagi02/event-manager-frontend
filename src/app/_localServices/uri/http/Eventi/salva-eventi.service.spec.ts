import { TestBed } from '@angular/core/testing';

import { SalvaEventiService } from './salva-eventi.service';

describe('SalvaEventiService', () => {
  let service: SalvaEventiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SalvaEventiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
