import { Component, computed, input, signal } from '@angular/core';
import { BloqueCompletar as Modelo } from '../../modelos/leccion';

/** Trozo del código: texto fijo o un hueco que rellena el alumno. */
type Segmento = { tipo: 'texto'; texto: string } | { tipo: 'hueco'; indice: number; respuestas: string[] };

@Component({
  selector: 'app-bloque-completar',
  templateUrl: './bloque-completar.html',
  styleUrl: './bloque-completar.scss',
})
export class BloqueCompletar {
  readonly bloque = input.required<Modelo>();

  /** Convierte "ng [[serve]] --open" en segmentos de texto y huecos. */
  protected readonly segmentos = computed<Segmento[]>(() => {
    const segmentos: Segmento[] = [];
    let indice = 0;
    this.bloque()
      // La respuesta no puede contener corchetes: así «[[[disabled]]]» se lee como «[» + hueco + «]»
      .codigo.split(/\[\[([^[\]]+?)\]\]/)
      .forEach((parte, i) => {
        // split con grupo de captura: las posiciones impares son el contenido de los huecos
        if (i % 2 === 0) segmentos.push({ tipo: 'texto', texto: parte });
        else segmentos.push({ tipo: 'hueco', indice: indice++, respuestas: parte.split('|') });
      });
    return segmentos;
  });

  private readonly huecos = computed(() =>
    this.segmentos().filter((s): s is Extract<Segmento, { tipo: 'hueco' }> => s.tipo === 'hueco'),
  );

  protected readonly valores = signal<string[]>([]);
  protected readonly comprobado = signal(false);

  protected readonly correctos = computed(() =>
    this.huecos().map((h) => h.respuestas.includes((this.valores()[h.indice] ?? '').trim())),
  );
  protected readonly aciertos = computed(() => this.correctos().filter(Boolean).length);
  protected readonly total = computed(() => this.huecos().length);

  protected escribir(indice: number, valor: string): void {
    this.comprobado.set(false);
    this.valores.update((v) => {
      const copia = [...v];
      copia[indice] = valor;
      return copia;
    });
  }

  protected verSolucion(): void {
    this.valores.set(this.huecos().map((h) => h.respuestas[0]));
    this.comprobado.set(true);
  }

  protected reiniciar(): void {
    this.valores.set([]);
    this.comprobado.set(false);
  }

  /** Ancho del input en caracteres, según la respuesta más larga. */
  protected ancho(respuestas: string[]): number {
    return Math.max(...respuestas.map((r) => r.length)) + 1;
  }
}
