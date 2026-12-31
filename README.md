# Portafolio de Niver Martínez

Mi portafolio: casos de estudio, proyectos y un chat con IA que responde sobre mi trabajo. En español e inglés.

**[nivermtz.dev](https://nivermtz.dev)** · [CV](https://cv.nivermtz.dev) · [LinkedIn](https://www.linkedin.com/in/niver-mtz/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/inicio-oscuro.webp">
  <img src="docs/inicio-claro.webp" alt="Página de inicio del portafolio, con el perfil a la izquierda y los casos de estudio a la derecha">
</picture>

> **In English:** my personal portfolio, built with Astro, Tailwind CSS and TypeScript. Each project is a single Markdown file that feeds its card, its detail page and the AI chat. The site is also available [in English](https://nivermtz.dev/en).

## Qué tiene

- **Un archivo por proyecto.** De cada ficha en Markdown salen la card, la página de detalle y lo que sabe el chat.
- **Chat IA** con Claude Haiku 4.5. Sus instrucciones se arman con las fichas y le piden no inventar lo que no está en ellas.
- **Datos de los repos.** Al compilar se leen de GitHub o GitLab los lenguajes y la fecha del último cambio.
- **Español e inglés**, con las mismas rutas en ambos idiomas.
- **Modo claro y oscuro**, con un estilo biselado inspirado en la web de los 2000.
- **Formulario de contacto** con Formspree, validación en el servidor y un campo trampa contra spam.

## Tecnologías

| Parte | Con qué |
| --- | --- |
| Sitio | Astro 7, TypeScript y Tailwind CSS 4, sin frameworks de UI |
| Chat | API de Anthropic |
| Contacto | Formspree |
| Pruebas | Vitest y `astro check` |
| Hosting | Vercel, con el código listo para Cloudflare Workers |

Las páginas se generan al compilar. Solo las rutas de `/api` corren en el servidor, así que las claves nunca llegan al navegador.

## Correrlo en local

Necesita Node 22.23.4 o más nuevo.

```bash
npm install
cp .env.example .env   # opcional, para el chat y el formulario
npm run dev            # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run check` | Revisa los tipos y las traducciones de la interfaz |
| `npm test` | Corre las pruebas |
| `npm run build` | Compila el sitio en `dist/` |
| `npm run preview` | Sirve lo compilado |

## Dónde está cada cosa

```text
src/
├── content/      Fichas de proyectos y notas, con su versión en inglés en en/
├── pages/        Rutas del sitio y /api (chat, contacto y estado)
├── components/   Piezas de la interfaz
├── layouts/      Estructura común de las páginas
├── lib/          Perfil, traducciones, chat y lectura de repos
├── styles/       Colores y estilos globales
└── assets/       Logo, foto y portadas
test/             Pruebas
```

## Agregar un proyecto

Cada proyecto es un archivo en `src/content/proyectos/`. De ahí salen la card, la página de detalle y lo que sabe el Chat IA.

1. Copia `_plantilla.md` con otro nombre. El nombre será la URL: `mi-proyecto.md` → `/proyectos/mi-proyecto`.
2. Pon la portada en `src/assets/proyectos/` y llena los campos.
3. Haz commit. Si falta un campo obligatorio, el build falla y dice cuál.

Los campos opcionales que no llenes no se muestran. Tres campos deciden cómo aparece el proyecto:

- `categoria`: `caso` lo pone en Casos de Estudio y `archivo`, en el Archivo.
- `destacado: true`: un proyecto del Archivo aparece también en Casos de Estudio.
- `diagrama`: de 2 a 4 capas de la arquitectura, que se dibujan en lugar de la portada.

Las notas funcionan igual, en `src/content/notas/`.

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
