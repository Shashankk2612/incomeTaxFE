import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateLatestUpdate } from './create-latest-update';

describe('CreateLatestUpdate', () => {
  let component: CreateLatestUpdate;
  let fixture: ComponentFixture<CreateLatestUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateLatestUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateLatestUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
