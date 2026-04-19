import { Component, input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-generic-slot',
  imports: [NgIf],
  templateUrl: './generic-slot.html',
  styleUrl: './generic-slot.scss',
})
export class GenericSlot {
  item = input<{ Name?: string; Item?: string; Image: string } | null>(null);

  get name(): string {
    return this.item()?.Name ?? this.item()?.Item ?? '';
  }
}
