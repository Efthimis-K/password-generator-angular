import { TestBed } from '@angular/core/testing';

import { Entropy } from './entropy';

describe('Entropy', () => {
  let service: Entropy;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Entropy);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
