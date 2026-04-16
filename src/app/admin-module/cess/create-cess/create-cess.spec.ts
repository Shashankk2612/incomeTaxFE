import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCess } from './create-cess';

describe('CreateCess', () => {
  let component: CreateCess;
  let fixture: ComponentFixture<CreateCess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateCess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
