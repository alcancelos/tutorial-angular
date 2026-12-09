import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Tutorial de Angular' },
  {
    path: 'leccion/:id',
    // Carga diferida: el código de la página de lección se descarga solo cuando se visita
    loadComponent: () => import('./paginas/leccion/leccion-pagina').then((m) => m.LeccionPagina),
  },
  { path: '**', component: NoEncontrada, title: 'Página no encontrada · Tutorial de Angular' },
];
