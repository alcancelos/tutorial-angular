import { Injectable, effect, signal } from '@angular/core';

const CLAVE = 'tutorial-angular:progreso';

/**
 * Guarda qué lecciones ha completado el alumno.
 * El estado vive en un signal y un effect lo persiste en localStorage.
 */
@Injectable({ providedIn: 'root' })
export class ProgresoService {
  readonly completadas = signal<string[]>(leer());

  constructor() {
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this.completadas())));
  }

  estaCompletada(id: string): boolean {
    return this.completadas().includes(id);
  }

  alternar(id: string): void {
    this.completadas.update((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );
  }
}

function leer(): string[] {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}
