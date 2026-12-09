import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Ruta comodín (**): cualquier URL que no coincide con otra ruta. */
@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  template: `
    <div class="contenido">
      <h1>404</h1>
      <p>Esta página no existe.</p>
      <a routerLink="/">Volver al inicio</a>
    </div>
  `,
  styles: `
    .contenido { padding: 4rem 0; text-align: center; }
    h1 { font-size: 4rem; margin: 0; color: var(--primario); }
  `,
})
export class NoEncontrada {}
