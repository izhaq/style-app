import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClosetService } from '../../services/closet.service';
import { Category, ClothingItem } from '../../models/clothing-item.model';

@Component({
  selector: 'app-closet-manager',
  templateUrl: './closet-manager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class ClosetManagerComponent {
  private closetService = inject(ClosetService);
  activeTab = signal<Category>('top');
  
  closetItems = computed(() => {
    return this.closetService.getItemsByCategory(this.activeTab());
  });

  setTab(tab: Category) {
    this.activeTab.set(tab);
  }
}
