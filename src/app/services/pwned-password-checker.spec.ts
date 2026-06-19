import { TestBed } from '@angular/core/testing';

import { PwnedPasswordChecker } from './pwned-password-checker';

describe('PwnedPasswordChecker', () => {
  let service: PwnedPasswordChecker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PwnedPasswordChecker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
