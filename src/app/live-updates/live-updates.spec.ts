import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveUpdates } from './live-updates';

describe('LiveUpdates', () => {
  let component: LiveUpdates;
  let fixture: ComponentFixture<LiveUpdates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveUpdates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiveUpdates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
