import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withHashLocation,
  withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Los parámetros de ruta (:id) llegan a los componentes como input()
      withComponentInputBinding(),
      // Al cambiar de página, volver arriba (y respetar anclas #seccion)
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      // Rutas con # (/#/leccion/...): GitHub Pages solo sirve archivos que existen,
      // y así el servidor siempre recibe la raíz y devuelve index.html
      withHashLocation(),
    ),
    // HttpClient no necesita configuración: en Angular 22 está disponible por defecto y usa fetch
  ],
};
