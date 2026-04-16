import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestUpdate } from './latest-update';

describe('LatestUpdate', () => {
  let component: LatestUpdate;
  let fixture: ComponentFixture<LatestUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LatestUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestUpdate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
