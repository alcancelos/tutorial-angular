import { Component, input } from '@angular/core';
import { BloqueTabla as Modelo } from '../../modelos/leccion';

@Component({
  selector: 'app-bloque-tabla',
  template: `
    <div class="contenedor">
      <table>
        <thead>
          <tr>
            @for (encabezado of bloque().encabezados; track $index) {
              <th>{{ encabezado }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (fila of bloque().filas; track $index) {
            <tr>
              @for (celda of fila; track $index) {
                <td [innerHTML]="celda"></td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .contenedor { margin: 1.5rem 0; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.925rem; }
    th, td { padding: 0.5rem 0.75rem; border: 1px solid var(--borde); text-align: left; vertical-align: top; }
    th { background: var(--fondo-suave); }
    td:first-child { font-weight: 600; }
  `,
})
export class BloqueTabla {
  readonly bloque = input.required<Modelo>();
}
