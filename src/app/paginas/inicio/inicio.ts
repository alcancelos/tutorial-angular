import { Component, computed, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LeccionesService } from '../../servicios/lecciones.service';
import { ProgresoService } from '../../servicios/progreso.service';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly lecciones = inject(LeccionesService).indice;
  protected readonly progreso = inject(ProgresoService);

  /** Primera lección disponible sin completar (o la primera, si ya están todas). */
  protected readonly siguiente = computed(() => {
    const disponibles = this.lecciones().filter((l) => l.disponible);
    return disponibles.find((l) => !this.progreso.estaCompletada(l.id)) ?? disponibles[0];
  });

  protected readonly empezado = computed(() => this.progreso.completadas().length > 0);
}
