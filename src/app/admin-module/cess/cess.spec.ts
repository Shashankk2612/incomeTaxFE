import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cess } from './cess';

describe('Cess', () => {
  let component: Cess;
  let fixture: ComponentFixture<Cess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
