import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldIncomeTaxSlab } from './old-income-tax-slab';

describe('OldIncomeTaxSlab', () => {
  let component: OldIncomeTaxSlab;
  let fixture: ComponentFixture<OldIncomeTaxSlab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OldIncomeTaxSlab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OldIncomeTaxSlab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
