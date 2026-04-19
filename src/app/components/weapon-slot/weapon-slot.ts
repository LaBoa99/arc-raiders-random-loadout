import { Component, input } from '@angular/core';
import type { Weapon, WeaponMod } from '../../core/interfaces/loadout.interface';
import { randomPick } from '../../core/utils/random.utils';

@Component({
  selector: 'app-weapon-slot',
  imports: [],
  templateUrl: './weapon-slot.html',
  styleUrl: './weapon-slot.scss',
})
export class WeaponSlot {
  weapon = input<Weapon | null>(null);
  mods   = input<WeaponMod[]>([]);
  roman  = ''

  constructor() {
    this.roman = this.getRomanNumeral();
  }

  private getRomanNumeral(): string {
    const romanNumerals = ['I', 'II', 'III', 'IV', 'V'];
    return randomPick(romanNumerals, 1)[0]!;
  }
}
