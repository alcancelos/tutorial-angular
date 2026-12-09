import { Component, computed, effect, inject, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Leccion } from '../../modelos/leccion';
import { LeccionesService } from '../../servicios/lecciones.service';
import { ProgresoService } from '../../servicios/progreso.service';
import { BloqueRenderer } from '../../bloques/bloque';

@Component({
  selector: 'app-leccion-pagina',
  imports: [RouterLink, BloqueRenderer],
  templateUrl: './leccion-pagina.html',
  styleUrl: './leccion-pagina.scss',
})
export class LeccionPagina {
  /** Viene del parámetro :id de la ruta (gracias a withComponentInputBinding). */
  readonly id = input.required<string>();

  /** Se vuelve a pedir automáticamente cada vez que cambia id(). */
  protected readonly leccion = httpResource<Leccion>(() => `lecciones/${this.id()}.json`);

  protected readonly progreso = inject(ProgresoService);
  private readonly lecciones = inject(LeccionesService).disponibles;

  private readonly posicion = computed(() => this.lecciones().findIndex((l) => l.id === this.id()));
  protected readonly anterior = computed(() => this.lecciones()[this.posicion() - 1]);
  protected readonly siguiente = computed(() =>
    this.posicion() >= 0 ? this.lecciones()[this.posicion() + 1] : undefined,
  );
  protected readonly completada = computed(() => this.progreso.estaCompletada(this.id()));

  constructor() {
    const titulo = inject(Title);
    effect(() => {
      const l = this.leccion.value();
      if (l) titulo.setTitle(`${l.numero}. ${l.titulo} · Tutorial de Angular`);
    });
  }
}
