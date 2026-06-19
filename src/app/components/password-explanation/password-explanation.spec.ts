import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordExplanation } from './password-explanation';

describe('PasswordExplanation', () => {
  let component: PasswordExplanation;
  let fixture: ComponentFixture<PasswordExplanation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordExplanation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordExplanation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
