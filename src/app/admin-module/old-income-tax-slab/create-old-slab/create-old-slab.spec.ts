import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOldSlab } from './create-old-slab';

describe('CreateOldSlab', () => {
  let component: CreateOldSlab;
  let fixture: ComponentFixture<CreateOldSlab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOldSlab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOldSlab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
