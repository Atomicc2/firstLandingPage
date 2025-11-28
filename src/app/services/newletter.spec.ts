import { TestBed } from '@angular/core/testing';

import { Newletter } from './newletter';

describe('Newletter', () => {
  let service: Newletter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Newletter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
