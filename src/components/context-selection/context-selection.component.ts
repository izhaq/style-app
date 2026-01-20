import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Context } from '../../models/clothing-item.model';

@Component({
  selector: 'app-context-selection',
  templateUrl: './context-selection.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class ContextSelectionComponent {
  @Output() contextSelected = new EventEmitter<Context>();

  selectContext(context: Context) {
    this.contextSelected.emit(context);
  }
}
