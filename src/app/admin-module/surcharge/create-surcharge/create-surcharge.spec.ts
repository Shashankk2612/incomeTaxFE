import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSurcharge } from './create-surcharge';

describe('CreateSurcharge', () => {
  let component: CreateSurcharge;
  let fixture: ComponentFixture<CreateSurcharge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateSurcharge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSurcharge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
