import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOldRebate } from './create-old-rebate';

describe('CreateOldRebate', () => {
  let component: CreateOldRebate;
  let fixture: ComponentFixture<CreateOldRebate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateOldRebate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOldRebate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
