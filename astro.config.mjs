import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Vercel define VERCEL=1 en sus builds. En cualquier otro lado se compila para Cloudflare.
// Al terminar la migración se puede borrar la rama de Vercel y vercel.json.
const adapter = process.env.VERCEL
  ? vercel()
  : cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' });

export default defineConfig({
  site: 'https://nivermtz.dev',
  adapter,
  session: false,
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-MX', en: 'en-US' } } })],
  vite: { plugins: [tailwindcss()] },
  // Rutas del sitio anterior
  redirects: {
    '/landing': '/',
    '/projects': '/proyectos',
    // El CV vive en su propio repo. Los PDF que antes estaban aquí llevan al vigente.
    '/assets/resume_niver_martinez.pdf': 'https://cv.nivermtz.dev/download',
    '/assets/NiverMartinez-Resume.pdf': 'https://cv.nivermtz.dev/en',
  },
  env: {
    schema: {
      ANTHROPIC_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      FORMSPREE_ENDPOINT: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
