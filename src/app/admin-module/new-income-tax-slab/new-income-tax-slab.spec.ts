import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewIncomeTaxSlab } from './new-income-tax-slab';

describe('NewIncomeTaxSlab', () => {
  let component: NewIncomeTaxSlab;
  let fixture: ComponentFixture<NewIncomeTaxSlab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewIncomeTaxSlab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewIncomeTaxSlab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
