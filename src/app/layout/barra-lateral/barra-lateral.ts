import { Component, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ResumenLeccion } from '../../modelos/leccion';
import { ProgresoService } from '../../servicios/progreso.service';

@Component({
  selector: 'app-barra-lateral',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './barra-lateral.html',
  styleUrl: './barra-lateral.scss',
})
export class BarraLateral {
  readonly lecciones = input.required<ResumenLeccion[]>();
  readonly abierta = input(false);

  /** Se emite al elegir una lección o tocar fuera, para cerrar el menú en móvil. */
  readonly cerrar = output<void>();

  protected readonly progreso = inject(ProgresoService);
}
