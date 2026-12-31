# Portafolio de Niver

Sitio en [Astro](https://astro.build) + Tailwind. Producción: https://nivermtz.dev

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # tipos
npm test         # pruebas
npm run build
```

Necesita Node 22.23.4 o más nuevo. Para usar el Chat IA y el formulario en local, copia `.env.example` como `.env` y llena sus claves.

## Agregar un proyecto

Cada proyecto es un archivo en `src/content/proyectos/`. De ahí salen la card, la página de detalle y lo que sabe el Chat IA.

1. Copia `_plantilla.md` con otro nombre. El nombre será la URL: `mi-proyecto.md` → `/proyectos/mi-proyecto`.
2. Pon la portada en `src/assets/proyectos/` y llena los campos.
3. Haz commit. Si falta un campo obligatorio, el build falla y dice cuál.

Los campos opcionales que no llenes no se muestran. Las notas funcionan igual, en `src/content/notas/`.

### Datos de GitHub o GitLab

Si la ficha tiene `repo`, al compilar se leen sus lenguajes y la fecha del último cambio. Funciona con GitHub, GitLab y GitLab propio (`gitlab.tudominio.com`). Si el servicio no responde, la página se publica sin esos datos.

| Caso | Qué poner en la ficha |
| --- | --- |
| Repo público | `repo: https://github.com/...` |
| Repo privado, leyendo sus datos | `repo` + `repoPrivado: true`, y un token de solo lectura en `GITHUB_TOKEN` o `GITLAB_TOKEN` |
| Repo que no puedes enlazar (NDA, otro servicio) | Sin `repo`; explica el caso en `nota` |

Un repo privado nunca se enlaza en el sitio ni en el Chat IA.

Los datos se actualizan en cada publicación. Para refrescarlos sin hacer cambios, programa un deploy hook.

## Español e inglés

El español vive en la raíz y el inglés en `/en`, con las mismas rutas. Los textos salen de tres lugares:

- **Fichas y notas:** la versión en inglés va en la carpeta `en/`, con el mismo nombre de archivo. Copia su `_plantilla.md`; solo lleva textos, lo demás se toma de la ficha en español. Si falta, en `/en` aparece el texto en español con la marca "In Spanish".
- **Interfaz** (menús, botones, formulario, chat): `src/lib/i18n.ts`. Si falta una traducción, `npm run check` lo avisa.
- **Perfil:** `src/lib/sitio.ts`.

Si cambias un texto en español, cambia también su versión en inglés.

## Datos del perfil

Bio, stack, "Ahora mismo", redes, CV, correo y ubicación están en `src/lib/sitio.ts`. Los colores, en `src/styles/global.css`.

## Publicar

`astro.config.mjs` elige el adaptador solo: Vercel cuando compila en Vercel, Cloudflare en cualquier otro lugar. En ambos hay que definir `ANTHROPIC_API_KEY` y `FORMSPREE_ENDPOINT`.

En Vercel, cada variable se activa por ambiente: marca **Production** y también **Preview** para que el chat y el formulario funcionen en las vistas previas. Un cambio de variables solo aplica a los deploys nuevos. Abre `/api/estado` para ver si un deploy las tiene (`true` o `false`, nunca su valor).

- **Vercel:** publica solo al hacer merge a `main`.
- **Cloudflare:** `npm run build` y `npx cf deploy`.
