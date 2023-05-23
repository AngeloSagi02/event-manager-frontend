import { TestBed } from '@angular/core/testing';

import { ImmaginiEventoService } from './immagini-evento.service';

describe('ImmaginiEventoService', () => {
  let service: ImmaginiEventoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImmaginiEventoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
