/** Entrada del índice de lecciones (public/lecciones/indice.json). */
export interface ResumenLeccion {
  id: string;
  numero: number;
  titulo: string;
  descripcion: string;
  /** Duración estimada en minutos. */
  duracion: number;
  /** false mientras la lección no está escrita: se muestra como "Próximamente". */
  disponible: boolean;
}

/** Lección completa (public/lecciones/<id>.json). */
export interface Leccion {
  id: string;
  numero: number;
  titulo: string;
  duracion: number;
  bloques: Bloque[];
}

/** Párrafos con HTML básico (<strong>, <code>, <a>, listas…). */
export interface BloqueTexto {
  tipo: 'texto';
  html: string;
}

/** Subtítulo de sección dentro de la lección. */
export interface BloqueTitulo {
  tipo: 'titulo';
  texto: string;
}

export interface BloqueCodigo {
  tipo: 'codigo';
  lenguaje: 'ts' | 'html' | 'scss' | 'json' | 'bash' | 'yaml';
  /** Nombre de archivo que se muestra en la cabecera del bloque (opcional). */
  archivo?: string;
  codigo: string;
}

export interface BloqueAviso {
  tipo: 'aviso';
  variante: 'info' | 'consejo' | 'cuidado';
  html: string;
}

export interface BloqueImagen {
  tipo: 'imagen';
  src: string;
  alt: string;
  pie?: string;
}

export interface BloqueTabla {
  tipo: 'tabla';
  encabezados: string[];
  filas: string[][];
}

export interface PreguntaQuiz {
  pregunta: string;
  opciones: string[];
  /** Índice (desde 0) de la opción correcta. */
  correcta: number;
  explicacion: string;
}

export interface BloqueQuiz {
  tipo: 'quiz';
  titulo?: string;
  preguntas: PreguntaQuiz[];
}

/**
 * Ejercicio de completar código. En `codigo`, cada hueco se escribe [[respuesta]];
 * si se aceptan varias respuestas: [[respuesta1|respuesta2]].
 */
export interface BloqueCompletar {
  tipo: 'completar';
  enunciado: string;
  codigo: string;
}

/** Práctica guiada en la máquina del alumno, con checklist de pasos. */
export interface BloquePractica {
  tipo: 'practica';
  /** Identifica la práctica para guardar los pasos marcados en localStorage. */
  id: string;
  titulo: string;
  html: string;
  pasos: string[];
  /** Enlace opcional para hacerla en el navegador (StackBlitz). */
  stackblitz?: string;
}

/** Unión discriminada por `tipo`: cada variante se pinta con su propio componente. */
export type Bloque =
  | BloqueTexto
  | BloqueTitulo
  | BloqueCodigo
  | BloqueAviso
  | BloqueImagen
  | BloqueTabla
  | BloqueQuiz
  | BloqueCompletar
  | BloquePractica;
