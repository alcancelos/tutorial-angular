import { Component, computed, input, signal } from '@angular/core';
import { BloqueQuiz as Modelo } from '../../modelos/leccion';
import { PreguntaQuiz } from './pregunta-quiz';

/** Conjunto de preguntas con marcador de aciertos. */
@Component({
  selector: 'app-bloque-quiz',
  imports: [PreguntaQuiz],
  template: `
    <section class="quiz">
      <h3>❓ {{ bloque().titulo ?? 'Comprueba lo aprendido' }}</h3>

      <!-- Al cambiar "intento", el track cambia y Angular recrea las preguntas (= reiniciar) -->
      @for (p of bloque().preguntas; track intento() + '-' + $index) {
        <app-pregunta-quiz [pregunta]="p" [numero]="$index + 1" (respondida)="registrar($event)" />
      }

      @if (terminado()) {
        <div class="marcador">
          <span>Has acertado <strong>{{ aciertos() }} de {{ total() }}</strong>.</span>
          <button type="button" (click)="reiniciar()">Reintentar</button>
        </div>
      }
    </section>
  `,
  styleUrl: './bloque-quiz.scss',
})
export class BloqueQuiz {
  readonly bloque = input.required<Modelo>();

  protected readonly intento = signal(0);
  private readonly respuestas = signal<boolean[]>([]);

  protected readonly total = computed(() => this.bloque().preguntas.length);
  protected readonly aciertos = computed(() => this.respuestas().filter(Boolean).length);
  protected readonly terminado = computed(() => this.respuestas().length === this.total());

  protected registrar(acierto: boolean): void {
    this.respuestas.update((r) => [...r, acierto]);
  }

  protected reiniciar(): void {
    this.respuestas.set([]);
    this.intento.update((n) => n + 1);
  }
}
