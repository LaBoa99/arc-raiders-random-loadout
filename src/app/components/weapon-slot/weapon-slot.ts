import { Component, input } from '@angular/core';
import type { Weapon, WeaponMod } from '../../core/interfaces/loadout.interface';

@Component({
  selector: 'app-weapon-slot',
  imports: [],
  templateUrl: './weapon-slot.html',
  styleUrl: './weapon-slot.scss',
})
export class WeaponSlot {
  weapon = input<Weapon | null>(null);
  mods   = input<WeaponMod[]>([]);
  roman  = input<string>('');
}
