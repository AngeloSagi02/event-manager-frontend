import { TestBed } from '@angular/core/testing';

import { ProgrammaEventoService } from './programma-evento.service';

describe('ProgrammaEventoService', () => {
  let service: ProgrammaEventoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgrammaEventoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
