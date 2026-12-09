import { Component, input } from '@angular/core';
import { BloqueTexto as Modelo } from '../../modelos/leccion';

/** Párrafo(s) con HTML básico. Angular sanea el HTML al usar [innerHTML]. */
@Component({
  selector: 'app-bloque-texto',
  template: `<div class="texto" [innerHTML]="bloque().html"></div>`,
})
export class BloqueTexto {
  readonly bloque = input.required<Modelo>();
}
