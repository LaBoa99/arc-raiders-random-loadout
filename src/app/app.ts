import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadoutBuilderService } from './core/services/loadout-builder';
import { GenericSlot } from './components/generic-slot/generic-slot';
import { WeaponSlot } from './components/weapon-slot/weapon-slot';
import type { Loadout, QuickUseItem } from './core/interfaces/loadout.interface';

const QUICK_SLOTS_TOTAL = 6;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GenericSlot, WeaponSlot],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('arc-raiders-random-loadout');

  loadout: Loadout | null = null;

  constructor(private builder: LoadoutBuilderService) {}

  get quickItems(): QuickUseItem[] {
    return this.loadout?.quick_items ?? [];
  }

  get emptyQuickSlots(): null[] {
    const filled = this.quickItems.length;
    const empty = Math.max(0, QUICK_SLOTS_TOTAL - filled);
    return Array(empty).fill(null);
  }

  generateLoadout(): void {
    this.loadout = this.builder.generate();
    console.log('Loadout generado:', this.loadout);
  }
}
