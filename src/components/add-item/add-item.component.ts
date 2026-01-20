import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, inject, OnDestroy, Output, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClosetService } from '../../services/closet.service';
import { Category, Context, Season } from '../../models/clothing-item.model';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class AddItemComponent implements OnDestroy {
  @ViewChild('videoElement') videoElement?: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement') canvasElement?: ElementRef<HTMLCanvasElement>;
  @Output() itemAdded = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  private closetService = inject(ClosetService);
  
  imageDataUrl = signal<string | null>(null);
  showCamera = signal(false);
  errorMsg = signal<string | null>(null);
  
  selectedCategory = signal<Category>('top');
  selectedSeason = signal<Season>('summer');
  selectedContexts = signal<Set<Context>>(new Set(['school', 'playground', 'party']));
  
  private stream: MediaStream | null = null;

  async startCamera() {
    this.errorMsg.set(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        this.showCamera.set(true);
        if (this.videoElement) {
          this.videoElement.nativeElement.srcObject = this.stream;
        }
      } else {
        this.errorMsg.set('Camera not supported on this device.');
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      this.errorMsg.set('Could not access the camera. Please check permissions.');
    }
  }

  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
    }
    this.showCamera.set(false);
  }

  captureImage() {
    if (this.videoElement && this.canvasElement) {
      const video = this.videoElement.nativeElement;
      const canvas = this.canvasElement.nativeElement;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        this.imageDataUrl.set(canvas.toDataURL('image/jpeg'));
        this.stopCamera();
      }
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => this.imageDataUrl.set(e.target?.result as string);
      reader.readAsDataURL(input.files[0]);
    }
  }

  reset() {
    this.imageDataUrl.set(null);
    this.stopCamera();
  }
  
  saveItem() {
    if (!this.imageDataUrl()) return;
    this.closetService.addItem({
      imageDataUrl: this.imageDataUrl()!,
      category: this.selectedCategory(),
      season: this.selectedSeason(),
      contexts: Array.from(this.selectedContexts()),
    });
    this.itemAdded.emit();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }
}
