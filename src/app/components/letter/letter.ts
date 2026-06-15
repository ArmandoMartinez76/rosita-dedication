import { Component, OnInit, signal } from '@angular/core';

interface Paragraph {
  text: string;
  isScript: boolean;
  class: string;
}

interface Heart {
  id: number;
  left: string;
  animationDuration: string;
  size: string;
}

@Component({
  selector: 'app-letter',
  standalone: true,
  templateUrl: './letter.html',
  styleUrl: './letter.css'
})
export class LetterComponent implements OnInit {
  pages: Paragraph[][] = [
    // Page 1
    [
      { text: "Mi preciosa Rosita,", isScript: true, class: 'greeting' },
      { text: "Eres la rosa más bella de mi jardín,", isScript: false, class: 'poem-line' },
      { text: "el pétalo suave que acaricia mi alma,", isScript: false, class: 'poem-line' },
      { text: "la esencia dulce que perfuma mi vida.", isScript: false, class: 'poem-line' }
    ],
    // Page 2
    [
      { text: "Tus ojos son dos luceros que me guían,", isScript: false, class: 'poem-line mt-4' },
      { text: "tu sonrisa es la luz de mis mañanas,", isScript: false, class: 'poem-line' },
      { text: "y en el murmullo de tu voz tan dulce,", isScript: false, class: 'poem-line' },
      { text: "encuentro la calma que mi corazón buscaba.", isScript: false, class: 'poem-line' }
    ],
    // Page 3
    [
      { text: "No necesito el cielo si te tengo a mi lado,", isScript: false, class: 'poem-line mt-4' },
      { text: "ni las estrellas si puedo mirar tus ojos.", isScript: false, class: 'poem-line' },
      { text: "Porque tú, Rosita, eres mi universo entero,", isScript: false, class: 'poem-line mt-4' },
      { text: "mi refugio perfecto y mi sueño cumplido.", isScript: false, class: 'poem-line' }
    ],
    // Page 4
    [
      { text: "Cuando te miro, el tiempo se detiene,", isScript: false, class: 'poem-line mt-4' },
      { text: "el mundo pierde su prisa y su ruido.", isScript: false, class: 'poem-line' },
      { text: "Solo existimos tú y yo, envueltos en magia,", isScript: false, class: 'poem-line mt-4' },
      { text: "en un abrazo donde siempre quiero quedarme.", isScript: false, class: 'poem-line' }
    ],
    // Page 5
    [
      { text: "Te quiero como la flor quiere al rocío,", isScript: false, class: 'poem-line mt-4' },
      { text: "como el amanecer anhela el primer rayo de sol.", isScript: false, class: 'poem-line' },
      { text: "Mi amor por ti florece cada día,", isScript: false, class: 'poem-line mt-4' },
      { text: "con colores más vivos y un aroma inmortal.", isScript: false, class: 'poem-line' }
    ],
    // Page 6
    [
      { text: "Si pudiera escribir en el cielo tu nombre,", isScript: false, class: 'poem-line mt-4' },
      { text: "lo haría con hilos de oro y polvo de estrellas,", isScript: false, class: 'poem-line' },
      { text: "para que todo el mundo supiera al mirarlo,", isScript: false, class: 'poem-line mt-4' },
      { text: "que eres tú, Rosita, la dueña de mi corazón.", isScript: false, class: 'poem-line' }
    ],
    // Page 7
    [
      { text: "En el laberinto de la vida,", isScript: false, class: 'poem-line mt-4' },
      { text: "tus manos son el hilo que me salva.", isScript: false, class: 'poem-line' },
      { text: "A tu lado cada paso es un baile,", isScript: false, class: 'poem-line mt-4' },
      { text: "y cada instante a tu lado es una canción.", isScript: false, class: 'poem-line' }
    ],
    // Page 8
    [
      { text: "Tus labios tienen el sabor de la poesía,", isScript: false, class: 'poem-line mt-4' },
      { text: "tus abrazos la calidez del verdadero hogar.", isScript: false, class: 'poem-line' },
      { text: "Amándote he descubierto el paraíso,", isScript: false, class: 'poem-line mt-4' },
      { text: "y es a tu lado donde siempre quiero estar.", isScript: false, class: 'poem-line' }
    ],
    // Page 9
    [
      { text: "No importan las distancias ni los miedos,", isScript: false, class: 'poem-line mt-4' },
      { text: "porque nuestro amor es un faro indestructible.", isScript: false, class: 'poem-line' },
      { text: "Rosita de mi vida, mi tesoro más grande,", isScript: false, class: 'poem-line mt-4' },
      { text: "gracias por iluminar cada rincón de mi ser.", isScript: false, class: 'poem-line' }
    ],
    // Page 10
    [
      { text: "Te prometo cuidarte como a la flor más frágil,", isScript: false, class: 'poem-line mt-4' },
      { text: "y amarte con la fuerza de un mar bravío.", isScript: false, class: 'poem-line' },
      { text: "Rosita, eres mi hoy, mi mañana y mi siempre.", isScript: false, class: 'poem-line mt-4' },
      { text: "Mi amada Rosita, eres el amor de mi vida.", isScript: false, class: 'poem-line mt-4 font-bold' },
      { text: "Por siempre tuyo,", isScript: true, class: 'closing mt-6' }
    ]
  ];

  currentPage = signal(0);
  fadeState = signal('none'); // 'none', 'out', 'in'
  
  hearts = signal<{ id: number, left: string, animationDuration: string, size: string }[]>([]);
  heartIdCounter = 0;

  ngOnInit() {
    this.spawnHearts(); // Initial burst of hearts when opening the letter
  }

  nextPage() {
    if (this.currentPage() < this.pages.length - 1 && this.fadeState() === 'none') {
      this.transitionPage(this.currentPage() + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 0 && this.fadeState() === 'none') {
      this.transitionPage(this.currentPage() - 1);
    }
  }

  transitionPage(newPage: number) {
    this.fadeState.set('out');
    this.spawnHearts();
    
    setTimeout(() => {
      this.currentPage.set(newPage);
      this.fadeState.set('in');
      
      setTimeout(() => {
        this.fadeState.set('none');
      }, 600); // 600ms for fade in
    }, 500); // 500ms for fade out
  }

  spawnHearts() {
    const newHearts: Heart[] = [];
    for (let i = 0; i < 20; i++) {
      newHearts.push({
        id: this.heartIdCounter++,
        left: Math.random() * 100 + '%',
        animationDuration: (Math.random() * 2 + 2) + 's', // 2s to 4s
        size: (Math.random() * 15 + 15) + 'px'
      });
    }
    
    this.hearts.update(h => [...h, ...newHearts]);
    
    setTimeout(() => {
      this.hearts.update(hearts => hearts.filter(h => !newHearts.includes(h)));
    }, 4000); // wait for animation to finish before clearing
  }
}
