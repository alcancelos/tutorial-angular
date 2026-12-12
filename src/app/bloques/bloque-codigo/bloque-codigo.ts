import { Component, computed, input, signal } from '@angular/core';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import scss from 'highlight.js/lib/languages/scss';
import json from 'highlight.js/lib/languages/json';
import bash from 'highlight.js/lib/languages/bash';
import yaml from 'highlight.js/lib/languages/yaml';
import { BloqueCodigo as Modelo } from '../../modelos/leccion';

// Solo registramos los lenguajes que usa el tutorial, para no cargar los ~190 de highlight.js.
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('scss', scss);
hljs.registerLanguage('json', json);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('yaml', yaml);

@Component({
  selector: 'app-bloque-codigo',
  templateUrl: './bloque-codigo.html',
  styleUrl: './bloque-codigo.scss',
})
export class BloqueCodigo {
  readonly bloque = input.required<Modelo>();

  /** HTML con <span class="hljs-…"> que genera highlight.js. */
  protected readonly resaltado = computed(
    () => hljs.highlight(this.bloque().codigo, { language: this.bloque().lenguaje }).value,
  );

  protected readonly copiado = signal(false);

  protected async copiar(): Promise<void> {
    await navigator.clipboard.writeText(this.bloque().codigo);
    this.copiado.set(true);
    setTimeout(() => this.copiado.set(false), 2000);
  }
}
