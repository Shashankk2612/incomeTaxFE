import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRebate } from './create-rebate';

describe('CreateRebate', () => {
  let component: CreateRebate;
  let fixture: ComponentFixture<CreateRebate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateRebate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateRebate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
