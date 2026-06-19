import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PwnedChecker } from './pwned-checker';

describe('PwnedChecker', () => {
  let component: PwnedChecker;
  let fixture: ComponentFixture<PwnedChecker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PwnedChecker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PwnedChecker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
