import { Component, input } from '@angular/core';
import { Bloque } from '../modelos/leccion';
import { BloqueTexto } from './bloque-texto/bloque-texto';
import { BloqueTitulo } from './bloque-titulo/bloque-titulo';
import { BloqueCodigo } from './bloque-codigo/bloque-codigo';
import { BloqueAviso } from './bloque-aviso/bloque-aviso';
import { BloqueImagen } from './bloque-imagen/bloque-imagen';
import { BloqueTabla } from './bloque-tabla/bloque-tabla';
import { BloqueQuiz } from './bloque-quiz/bloque-quiz';
import { BloqueCompletar } from './bloque-completar/bloque-completar';
import { BloquePractica } from './bloque-practica/bloque-practica';

/**
 * Recibe un bloque cualquiera y delega en el componente de su tipo.
 * Para añadir un tipo nuevo: interfaz en modelos/leccion.ts + componente + un @case aquí.
 */
@Component({
  selector: 'app-bloque',
  imports: [
    BloqueTexto,
    BloqueTitulo,
    BloqueCodigo,
    BloqueAviso,
    BloqueImagen,
    BloqueTabla,
    BloqueQuiz,
    BloqueCompletar,
    BloquePractica,
  ],
  template: `
    @let b = bloque();
    @switch (b.tipo) {
      @case ('texto') { <app-bloque-texto [bloque]="b" /> }
      @case ('titulo') { <app-bloque-titulo [bloque]="b" /> }
      @case ('codigo') { <app-bloque-codigo [bloque]="b" /> }
      @case ('aviso') { <app-bloque-aviso [bloque]="b" /> }
      @case ('imagen') { <app-bloque-imagen [bloque]="b" /> }
      @case ('tabla') { <app-bloque-tabla [bloque]="b" /> }
      @case ('quiz') { <app-bloque-quiz [bloque]="b" /> }
      @case ('completar') { <app-bloque-completar [bloque]="b" /> }
      @case ('practica') { <app-bloque-practica [bloque]="b" /> }
    }
  `,
})
export class BloqueRenderer {
  readonly bloque = input.required<Bloque>();
}
