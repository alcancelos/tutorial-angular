import { Component, computed, input } from '@angular/core';
import { BloqueAviso as Modelo } from '../../modelos/leccion';

const ETIQUETAS = {
  info: { icono: 'ℹ️', titulo: 'Para saber más' },
  consejo: { icono: '💡', titulo: 'Consejo' },
  cuidado: { icono: '⚠️', titulo: 'Cuidado' },
} as const;

@Component({
  selector: 'app-bloque-aviso',
  template: `
    <aside class="aviso" [class]="bloque().variante">
      <p class="titulo">{{ etiqueta().icono }} {{ etiqueta().titulo }}</p>
      <div class="texto" [innerHTML]="bloque().html"></div>
    </aside>
  `,
  styleUrl: './bloque-aviso.scss',
})
export class BloqueAviso {
  readonly bloque = input.required<Modelo>();
  protected readonly etiqueta = computed(() => ETIQUETAS[this.bloque().variante]);
}
