import { ChangeDetectionStrategy, Component, computed, effect, EventEmitter, inject, input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClosetService } from '../../services/closet.service';
import { Context, Outfit, Season } from '../../models/clothing-item.model';

@Component({
  selector: 'app-outfit-discovery',
  templateUrl: './outfit-discovery.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class OutfitDiscoveryComponent {
  context = input.required<Context>();
  @Output() back = new EventEmitter<void>();

  private closetService = inject(ClosetService);
  
  outfits = signal<Outfit[]>([]);
  // For now, season is hardcoded. In a real app, this could come from a weather service.
  season = signal<Season>('summer'); 
  showConfetti = signal(false);
  
  constructor() {
    effect(() => {
      this.generateNewOutfits();
    });
  }

  generateNewOutfits() {
    const newOutfits = this.closetService.generateOutfits(this.context(), this.season());
    this.outfits.set(newOutfits);
  }
  
  selectOutfit() {
    this.showConfetti.set(true);
    setTimeout(() => this.showConfetti.set(false), 3000);
  }
}
