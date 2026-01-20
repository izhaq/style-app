import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './components/home/home.component';
import { ContextSelectionComponent } from './components/context-selection/context-selection.component';
import { OutfitDiscoveryComponent } from './components/outfit-discovery/outfit-discovery.component';
import { ClosetManagerComponent } from './components/closet-manager/closet-manager.component';
import { AddItemComponent } from './components/add-item/add-item.component';
import { Context } from './models/clothing-item.model';

type View = 'home' | 'context' | 'discovery' | 'closet' | 'add';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    HomeComponent,
    ContextSelectionComponent,
    OutfitDiscoveryComponent,
    ClosetManagerComponent,
    AddItemComponent,
  ],
})
export class AppComponent {
  currentView = signal<View>('home');
  selectedContext = signal<Context | null>(null);

  changeView(view: View): void {
    this.currentView.set(view);
  }

  onContextSelected(context: Context): void {
    this.selectedContext.set(context);
    this.changeView('discovery');
  }

  onBackToContext(): void {
    this.selectedContext.set(null);
    this.changeView('context');
  }

  onItemAdded(): void {
    this.changeView('closet');
  }
}
