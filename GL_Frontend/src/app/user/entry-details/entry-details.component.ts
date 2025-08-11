import { Component, EventEmitter, HostListener, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-entry-details',
  standalone: false,
  templateUrl: './entry-details.component.html',
  styleUrl: './entry-details.component.css'
})
export class EntryDetailsComponent {

  @Input() entry: any | null = null;
  @Output() closed = new EventEmitter<void>();

  visible = false; // for scale/fade animation

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['entry']) {
      // when entry arrives, show animation and lock scroll
      if (this.entry) {
        setTimeout(() => (this.visible = true), 0);
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
        this.visible = false;
      }
    }
  }

  close() {
    this.visible = false;
    setTimeout(() => {
      this.closed.emit();
      document.body.style.overflow = '';
    }, 200); // must match duration-200 in HTML
  }

  // ESC key closes the modal
  @HostListener('window:keydown.escape')
  onEsc() { if (this.entry) this.close(); }

}
