import { Component } from '@angular/core';
import { EnvelopeComponent } from './components/envelope/envelope';
import { LetterComponent } from './components/letter/letter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EnvelopeComponent, LetterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  showLetter = false;

  onOpenLetter() {
    this.showLetter = true;
  }
}
