import { Injectable, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ResumenLeccion } from '../modelos/leccion';

/** Carga el índice de lecciones desde public/lecciones/indice.json. */
@Injectable({ providedIn: 'root' })
export class LeccionesService {
  private readonly recurso = httpResource<ResumenLeccion[]>(() => 'lecciones/indice.json', {
    defaultValue: [],
  });

  /** Todas las lecciones del temario, en orden. */
  readonly indice = computed(() => this.recurso.value());

  /** Solo las que ya se pueden abrir. */
  readonly disponibles = computed(() => this.indice().filter((l) => l.disponible));
}
