import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateNewSlab } from './create-new-slab';

describe('CreateNewSlab', () => {
  let component: CreateNewSlab;
  let fixture: ComponentFixture<CreateNewSlab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateNewSlab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateNewSlab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
