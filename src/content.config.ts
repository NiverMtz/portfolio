import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Los archivos que empiezan con "_" (como _plantilla.md) no se publican.
const patron = '**/[^_]*.md';

const proyectos = defineCollection({
  loader: glob({ base: './src/content/proyectos', pattern: patron }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      anio: z.number().int(),
      /** Primer año, si duró varios: con anio 2026 se muestra "2022–2026". */
      desde: z.number().int().optional(),
      /** "caso" = caso de estudio, "archivo" = Archivo (2020-2023) */
      categoria: z.enum(['caso', 'archivo']),
      resumen: z.string(),
      stack: z.array(z.string()).min(1),
      reto: z.string(),
      hice: z.array(z.string()).default([]),
      /** Si falta, la sección no se muestra. */
      resultado: z.string().optional(),
      rol: z.string().optional(),
      tipo: z.string().optional(),
      portada: image(),
      /** En las cards: "recortar" llena el espacio, "completo" muestra la portada entera. */
      encuadre: z.enum(['recortar', 'completo']).default('recortar'),
      /** Capas de la arquitectura. Si está, el diagrama se dibuja en lugar de la portada. */
      diagrama: z.array(z.string()).min(2).max(4).optional(),
      capturas: z.array(z.object({ imagen: image(), pie: z.string() })).default([]),
      demo: z.url().optional(),
      /** URL del repo en GitHub, GitLab u otro. De los dos primeros se leen datos al compilar. */
      repo: z.url().optional(),
      /** true = se leen sus datos, pero nunca se enlaza el código. */
      repoPrivado: z.boolean().default(false),
      /** Aclaración corta, ej. "Código privado (NDA)". */
      nota: z.string().optional(),
    }),
});

const notas = defineCollection({
  loader: glob({ base: './src/content/notas', pattern: patron }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    resumen: z.string(),
    temas: z.array(z.string()).default([]),
  }),
});

export const collections = { proyectos, notas };
