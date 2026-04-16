import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldRebate } from './old-rebate';

describe('OldRebate', () => {
  let component: OldRebate;
  let fixture: ComponentFixture<OldRebate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OldRebate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OldRebate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
