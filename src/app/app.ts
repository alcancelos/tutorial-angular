import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './layout/cabecera/cabecera';
import { BarraLateral } from './layout/barra-lateral/barra-lateral';
import { LeccionesService } from './servicios/lecciones.service';
import { ProgresoService } from './servicios/progreso.service';

/** Componente raíz: monta la estructura (cabecera + barra lateral) y el router-outlet. */
@Component({
  imports: [RouterOutlet, Cabecera, BarraLateral],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly progreso = inject(ProgresoService);
  protected readonly lecciones = inject(LeccionesService).indice;

  /** Estado del menú lateral en móvil. */
  protected readonly menuAbierto = signal(false);

  protected readonly completadas = computed(
    () => this.lecciones().filter((l) => this.progreso.estaCompletada(l.id)).length,
  );

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }
}
