import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TemaService } from '../../servicios/tema.service';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.scss',
})
export class Cabecera {
  readonly completadas = input.required<number>();
  readonly total = input.required<number>();

  /** El botón ☰ (solo visible en móvil) pide al padre que abra/cierre el menú. */
  readonly alternarMenu = output<void>();

  protected readonly tema = inject(TemaService);
  protected readonly porcentaje = computed(() =>
    this.total() ? Math.round((this.completadas() / this.total()) * 100) : 0,
  );
}
