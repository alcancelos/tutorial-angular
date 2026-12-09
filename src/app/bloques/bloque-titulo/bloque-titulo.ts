import { Component, input } from '@angular/core';
import { BloqueTitulo as Modelo } from '../../modelos/leccion';

@Component({
  selector: 'app-bloque-titulo',
  template: `<h2>{{ bloque().texto }}</h2>`,
})
export class BloqueTitulo {
  readonly bloque = input.required<Modelo>();
}
