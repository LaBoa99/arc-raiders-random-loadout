import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericSlot } from './generic-slot';

describe('GenericSlot', () => {
  let component: GenericSlot;
  let fixture: ComponentFixture<GenericSlot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenericSlot]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenericSlot);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
