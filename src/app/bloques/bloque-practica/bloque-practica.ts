import { Component, computed, effect, input, linkedSignal } from '@angular/core';
import { BloquePractica as Modelo } from '../../modelos/leccion';

/** Práctica guiada: el alumno la hace en su máquina y va marcando los pasos. */
@Component({
  selector: 'app-bloque-practica',
  templateUrl: './bloque-practica.html',
  styleUrl: './bloque-practica.scss',
})
export class BloquePractica {
  readonly bloque = input.required<Modelo>();

  private readonly clave = computed(() => `tutorial-angular:practica:${this.bloque().id}`);

  /** Pasos marcados. linkedSignal lo vuelve a leer de localStorage si cambia la práctica. */
  protected readonly marcados = linkedSignal<boolean[]>(() => leer(this.clave()));

  protected readonly hechos = computed(() => this.marcados().filter(Boolean).length);
  protected readonly terminada = computed(() => this.hechos() === this.bloque().pasos.length);

  constructor() {
    effect(() => localStorage.setItem(this.clave(), JSON.stringify(this.marcados())));
  }

  protected alternar(indice: number): void {
    this.marcados.update((m) => {
      const copia = [...m];
      copia[indice] = !copia[indice];
      return copia;
    });
  }
}

function leer(clave: string): boolean[] {
  try {
    const guardado = JSON.parse(localStorage.getItem(clave) ?? '[]');
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}
