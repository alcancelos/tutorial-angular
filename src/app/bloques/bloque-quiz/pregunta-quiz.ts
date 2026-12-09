import { Component, computed, input, output, signal } from '@angular/core';
import { PreguntaQuiz as Modelo } from '../../modelos/leccion';

/** Una pregunta de opción múltiple con corrección inmediata. */
@Component({
  selector: 'app-pregunta-quiz',
  templateUrl: './pregunta-quiz.html',
  styleUrl: './pregunta-quiz.scss',
})
export class PreguntaQuiz {
  readonly pregunta = input.required<Modelo>();
  readonly numero = input.required<number>();

  /** Avisa al quiz padre de si se acertó (true) o no (false). */
  readonly respondida = output<boolean>();

  protected readonly elegida = signal<number | null>(null);
  protected readonly acertada = computed(() => this.elegida() === this.pregunta().correcta);

  protected elegir(indice: number): void {
    if (this.elegida() !== null) return; // solo se puede responder una vez por intento
    this.elegida.set(indice);
    this.respondida.emit(this.acertada());
  }
}
