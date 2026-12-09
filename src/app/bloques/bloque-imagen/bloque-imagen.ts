import { Component, input } from '@angular/core';
import { BloqueImagen as Modelo } from '../../modelos/leccion';

@Component({
  selector: 'app-bloque-imagen',
  template: `
    <figure>
      <img [src]="bloque().src" [alt]="bloque().alt" loading="lazy" />
      @if (bloque().pie; as pie) {
        <figcaption>{{ pie }}</figcaption>
      }
    </figure>
  `,
  styles: `
    figure { margin: 1.5rem 0; text-align: center; }
    img { max-width: 100%; border: 1px solid var(--borde); border-radius: var(--radio); }
    figcaption { margin-top: 0.5rem; font-size: 0.875rem; color: var(--texto-suave); }
  `,
})
export class BloqueImagen {
  readonly bloque = input.required<Modelo>();
}
