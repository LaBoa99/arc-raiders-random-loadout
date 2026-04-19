import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeaponSlot } from './weapon-slot';

describe('WeaponSlot', () => {
  let component: WeaponSlot;
  let fixture: ComponentFixture<WeaponSlot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeaponSlot]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeaponSlot);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
