import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rebate } from './rebate';

describe('Rebate', () => {
  let component: Rebate;
  let fixture: ComponentFixture<Rebate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Rebate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rebate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
