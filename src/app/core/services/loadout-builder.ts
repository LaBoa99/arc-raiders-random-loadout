import { Injectable } from '@angular/core';
import { LoadoutService } from './loadout';
import { randomPick } from '../utils/random.utils';
import type { ILoadoutBuilder, Loadout, Weapon, WeaponMod } from '../interfaces/loadout.interface';

@Injectable({
  providedIn: 'root',
})
export class LoadoutBuilderService implements ILoadoutBuilder {
  private _loadout: Loadout = this.emptyLoadout();
  private _compatibleShieldTypes: string[] = [];
  private _quickItemSlots: number = 0;

  constructor(private data: LoadoutService) {}

  get loadout(): Loadout {
    return this._loadout;
  }

  reset(): void {
    this._loadout = this.emptyLoadout();
    this._compatibleShieldTypes = [];
    this._quickItemSlots = 0;
  }

  // Step 1: augment defines compatible shields + quick item count
  chooseAugment(): void {
    const [augment] = randomPick(this.data.augments, 1);
    this._loadout.augment = augment;
    this._compatibleShieldTypes = this.parseShieldTypes(augment.ShieldCompatibility);
    this._quickItemSlots = Number(augment['Slots: Quick Use']) || 4;
  }

  // Step 2: filter shields by augment compatibility
  chooseShield(): void {
    const compatible = this.data.shields.filter(shield => {
      const type = shield.Name.split(' ')[0]; // "Light", "Medium", "Heavy"
      return this._compatibleShieldTypes.includes(type);
    });

    const pool = compatible.length > 0 ? compatible : this.data.shields;
    const [shield] = randomPick(pool, 1);
    this._loadout.shield = shield;
  }

  // Step 3: pick N quick items based on augment slots
  chooseQuickUseItems(): void {
    this._loadout.quick_items = randomPick(this.data.quickUseItems, this._quickItemSlots);
  }

  // Step 4: pick primary weapon
  choosePrimaryWeapon(): void {
    const [weapon] = randomPick(this.data.weapons, 1);
    this._loadout.primary_weapon = weapon;
  }

  chooseMods(weapon: Weapon): WeaponMod[] {
    const modSlotTypes = [...new Set(weapon['Mod Components'])];
    const allMods = this.data.config.sections.mods.items;

    return modSlotTypes.map(slotType => {
      const matching = allMods.filter(mod => mod['Slot'] === slotType);
      const [picked] = randomPick(matching, 1);
      return picked as WeaponMod;
    }).filter(Boolean);
  }

  // Step 5: pick secondary weapon, different type from primary
  chooseSecondaryWeapon(): void {
    const primary = this._loadout.primary_weapon;
    const pool = primary
      ? this.data.weapons.filter(w => w['Ammo Type'] !== primary['Ammo Type'])
      : this.data.weapons;

    const fallback = pool.length > 0 ? pool : this.data.weapons.filter(w => w.Name !== primary?.Name);
    const [weapon] = randomPick(fallback.length > 0 ? fallback : this.data.weapons, 1);
    this._loadout.secondary_weapon = weapon;
  }

  chooseMap(): void {
    const [map] = randomPick(this.data.maps, 1);
    this._loadout.map = map;
  }

  // Runs the full pipeline
  generate(): Loadout {
    this.reset();
    this.chooseAugment();
    this.chooseShield();
    this.chooseQuickUseItems();
    this.choosePrimaryWeapon();
    if (this._loadout.primary_weapon) {
      this._loadout.primary_mods = this.chooseMods(this._loadout.primary_weapon);
    }
    this.chooseSecondaryWeapon();
    if (this._loadout.secondary_weapon) {
      this._loadout.secondary_mods = this.chooseMods(this._loadout.secondary_weapon);
    }
    this.chooseMap();
    return this._loadout;
  }

  private parseShieldTypes(compatibility: string): string[] {
    return ['Light', 'Medium', 'Heavy'].filter(t => compatibility.includes(t));
  }

  private emptyLoadout(): Loadout {
    return { primary_weapon: null, primary_mods: [], secondary_weapon: null, secondary_mods: [], augment: null, shield: null, quick_items: [], map: null };
  }
}
