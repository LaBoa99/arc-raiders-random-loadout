export interface Weapon {
  Name: string;
  'Ammo Type': string;
  'Firing Mode': string;
  Damage: string;
  'Fire Rate': string;
  Range: string;
  'Mod Slots': string;
  Image: string;
  'Mod Components': string[];
}

export interface Augment {
  Augment: string;
  'Weight Limit': string;
  ShieldCompatibility: string;
  Ability: string;
  'Integrated Tool': string;
  Image: string;
  [key: string]: string;
}

export interface Shield {
  Name: string;
  'Total Charge': string;
  'Damage Mitigation': string;
  'Movement Penalty': string;
  Weight: string;
  'Compatible Augments': string;
  Image: string;
}

export interface QuickUseItem {
  Name?: string;
  Item?: string;
  Image: string;
  Description?: string;
  [key: string]: string | undefined;
}

export interface GameMap {
  Map: string;
  Details: string;
  Description: string;
  Image: string;
}

export interface WeaponMod {
  'Weapon Mod': string;
  Slot: string;
  Image: string;
  Function: string;
}

export interface ArcRaidersConfig {
  base_path: string;
  sections: {
    weapons: { label: string; items: Weapon[] };
    augments: { label: string; items: Augment[] };
    shields: { label: string; items: Shield[] };
    quick_use: { label: string; items: QuickUseItem[] };
    mods: { label: string; items: any[] };
    maps: { label: string; items: GameMap[] };
  };
}

export interface Loadout {
  primary_weapon: Weapon | null;
  primary_mods: WeaponMod[];
  secondary_weapon: Weapon | null;
  secondary_mods: WeaponMod[];
  augment: Augment | null;
  shield: Shield | null;
  quick_items: QuickUseItem[];
  map: GameMap | null;
}

export interface ILoadoutBuilder {
    reset(): void;
    chooseAugment(): void;
    chooseShield(): void;
    chooseQuickUseItems(): void;
    choosePrimaryWeapon(): void;
    chooseSecondaryWeapon(): void;
    chooseMods(weapon: any): void;
    chooseMap(): void;
}
