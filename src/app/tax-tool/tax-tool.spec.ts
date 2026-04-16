import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxTool } from './tax-tool';

describe('TaxTool', () => {
  let component: TaxTool;
  let fixture: ComponentFixture<TaxTool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxTool]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxTool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
