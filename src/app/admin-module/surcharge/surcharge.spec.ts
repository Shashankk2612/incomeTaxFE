import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Surcharge } from './surcharge';

describe('Surcharge', () => {
  let component: Surcharge;
  let fixture: ComponentFixture<Surcharge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Surcharge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Surcharge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
