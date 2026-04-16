import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllLiveUpdates } from './all-live-updates';

describe('AllLiveUpdates', () => {
  let component: AllLiveUpdates;
  let fixture: ComponentFixture<AllLiveUpdates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllLiveUpdates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllLiveUpdates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
