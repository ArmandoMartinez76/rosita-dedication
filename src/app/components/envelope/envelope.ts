import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-envelope',
  standalone: true,
  templateUrl: './envelope.html',
  styleUrl: './envelope.css'
})
export class EnvelopeComponent {
  @Output() openLetter = new EventEmitter<void>();
  isOpen = false;

  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    setTimeout(() => {
      this.openLetter.emit();
    }, 1800); // Wait for the flap and letter peek animation to finish
  }
}
