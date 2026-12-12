# Tutorial de Angular

Tutorial práctico de **Angular 22** en español, hecho con el propio Angular. Va desde la instalación del entorno hasta publicar una aplicación en GitHub Pages, con el estilo moderno del framework: componentes standalone, signals y control flow (`@if`, `@for`).

**👉 Léelo aquí: https://alcancelos.github.io/tutorial-angular/**

## Temario

| | Lección |
|---|---|
| 0 | ¿Qué es Angular? |
| 1 | Prepara tu entorno y crea tu primera app |
| 2 | Estructura del proyecto |
| 3 | Componentes |
| 4 | Templates |
| 5 | Signals y estado |
| 6 | Servicios e inyección de dependencias |
| 7 | Routing |
| 8 | Formularios (Signal Forms) |
| 9 | HttpClient |
| 10 | Build y deploy a GitHub Pages |
| 11 | Caso práctico: cómo está hecha esta app |
| 12 | Conclusiones |

Cada lección incluye ejercicios: preguntas tipo test, completar código y prácticas guiadas con checklist. El progreso se guarda en el navegador (localStorage).

## Arrancarlo en local

Necesitas **Node.js 26** (Angular 22 pide `^22.22.3`, `^24.15.0` o `>=26`).

```bash
git clone https://github.com/alcancelos/tutorial-angular.git
cd tutorial-angular
npm ci
npm start
```

Se abre en http://localhost:4200/.

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo (`ng serve`), recarga al guardar |
| `npm run build` | Compila para producción en `dist/tutorial-angular/browser` |
| `npm test` | Ejecuta los tests con Vitest |

## Cómo está organizado

El contenido no está en el código: cada lección es un archivo JSON con una lista de **bloques** (texto, código, aviso, imagen, tabla, quiz, completar, práctica…), y hay un componente Angular por cada tipo de bloque.

```
src/app/
├── modelos/leccion.ts      tipos de las lecciones y de los bloques
├── servicios/              lecciones, progreso y tema claro/oscuro
├── layout/                 cabecera y barra lateral
├── paginas/                inicio, lección y página no encontrada
└── bloques/                un componente por tipo de bloque

public/
├── lecciones/indice.json   el temario
├── lecciones/<id>.json     el contenido de cada lección
└── img/                    capturas de pantalla
```

La lección 11 recorre este código en detalle.

### Añadir o editar una lección

1. Crea o edita `public/lecciones/<id>.json`, siguiendo los tipos de `src/app/modelos/leccion.ts`.
2. Añádela a `public/lecciones/indice.json` con `"disponible": true`.

No hace falta tocar ningún componente.

## Publicación

Cada push a `main` ejecuta el workflow [`.github/workflows/publicar.yml`](.github/workflows/publicar.yml), que compila con `--base-href /tutorial-angular/` y publica el resultado en GitHub Pages. La app usa rutas con `#` (`withHashLocation()`) para que recargar cualquier página funcione en un servidor de archivos estáticos.

## Tecnologías

- [Angular](https://angular.dev) 22: standalone, signals, `httpResource`, router con carga diferida
- SCSS con variables CSS (tema claro y oscuro)
- [highlight.js](https://highlightjs.org) para resaltar el código
- Vitest para los tests
- GitHub Actions y GitHub Pages
