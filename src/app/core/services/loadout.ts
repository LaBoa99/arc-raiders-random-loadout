import { Injectable } from '@angular/core';
import config from '../../database/arc-raiders-config.json';
import type { ArcRaidersConfig, Weapon, Augment, Shield, QuickUseItem, GameMap } from '../interfaces/loadout.interface';

@Injectable({
  providedIn: 'root',
})
export class LoadoutService {
  readonly config: ArcRaidersConfig = config as ArcRaidersConfig;

  get weapons(): Weapon[] {
    return this.config.sections.weapons.items;
  }

  get augments(): Augment[] {
    return this.config.sections.augments.items;
  }

  get shields(): Shield[] {
    return this.config.sections.shields.items;
  }

  get quickUseItems(): QuickUseItem[] {
    return this.config.sections.quick_use.items;
  }

  get maps(): GameMap[] {
    return this.config.sections.maps.items;
  }
}
