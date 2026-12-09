import { Injectable, effect, signal } from '@angular/core';

export type Tema = 'claro' | 'oscuro';

const CLAVE = 'tutorial-angular:tema';

/** Tema claro/oscuro: se aplica como atributo data-tema en <html>. */
@Injectable({ providedIn: 'root' })
export class TemaService {
  readonly tema = signal<Tema>(inicial());

  constructor() {
    effect(() => {
      document.documentElement.dataset['tema'] = this.tema();
      localStorage.setItem(CLAVE, this.tema());
    });
  }

  alternar(): void {
    this.tema.update((t) => (t === 'claro' ? 'oscuro' : 'claro'));
  }
}

function inicial(): Tema {
  const guardado = localStorage.getItem(CLAVE);
  if (guardado === 'claro' || guardado === 'oscuro') return guardado;
  // matchMedia no existe en algunos entornos (p. ej. los tests con jsdom)
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
}
