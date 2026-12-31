import type { Idioma } from './i18n';

/** Datos del perfil. Se usan en las tarjetas, el footer, el SEO y el Chat IA. */
export const sitio = {
  nombre: 'Niver Martínez',
  rol: 'Full Stack LLM Developer & Software Engineer',
  stack: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'Ionic / Cordova', 'Kotlin', 'Astro', 'Node.js', 'LLMs', 'OpenCV'],
  github: 'https://github.com/NiverMtz',
  linkedin: 'https://www.linkedin.com/in/niver-mtz/',
  dominio: 'nivermtz.dev',
  /** Opcionales: mientras estén vacíos no aparecen en el footer. */
  correo: '',
  ubicacion: '',
};

interface Perfil {
  descripcion: string;
  /** `bio` y `ahora` aceptan links: [texto](url) */
  bio: string[];
  ahora: string[];
  cv: string;
}

/** Lo que cambia con el idioma. */
export const perfil: Record<Idioma, Perfil> = {
  es: {
    descripcion:
      'Portafolio de Niver Martínez, Full Stack LLM Developer y Software Engineer: proyectos con Angular, TypeScript, RxJS e integración de IA.',
    bio: [
      'Más de 6 años en front-end y mobile con foco en [Angular (13–20)](/proyectos/onboarding-multicanal#arquitectura--modernización), TypeScript, Signals y RxJS.',
      '[Integración de LLMs](/proyectos/onboarding-multicanal#ingeniería-asistida-por-ia) en soluciones web empresariales y prototipado con Astro, Tailwind CSS y Node.js.',
      'De apps híbridas con [bridges nativos](/proyectos/onboarding-multicanal#puente-híbrido--nativo) (Ionic/Cordova/Kotlin) a dashboards de alta concurrencia.',
    ],
    ahora: [
      '[Full Stack LLM Development Analyst](https://www.linkedin.com/in/niver-mtz/) en [Accenture México](https://www.accenture.com/mx-es)',
      '[Maestría en Dirección e Ingeniería de Software](https://utel.edu.mx/maestria-en-direccion-e-ingenieria-de-software) en [UTEL](https://utel.edu.mx)',
    ],
    cv: 'https://cv.nivermtz.dev/download',
  },
  en: {
    descripcion:
      'Portfolio of Niver Martínez, Full Stack LLM Developer and Software Engineer: projects with Angular, TypeScript, RxJS and AI integration.',
    bio: [
      '6+ years in front-end and mobile, focused on [Angular (13–20)](/en/proyectos/onboarding-multicanal#architecture--modernization), TypeScript, Signals and RxJS.',
      '[LLM integration](/en/proyectos/onboarding-multicanal#ai-assisted-engineering) in enterprise web solutions, and prototyping with Astro, Tailwind CSS and Node.js.',
      'From hybrid apps with [native bridges](/en/proyectos/onboarding-multicanal#hybrid-to-native-bridge) (Ionic/Cordova/Kotlin) to high-concurrency dashboards.',
    ],
    ahora: [
      '[Full Stack LLM Development Analyst](https://www.linkedin.com/in/niver-mtz/) at [Accenture Mexico](https://www.accenture.com/mx-es)',
      '[Master’s Degree in Software Engineering and Management](https://utel.edu.mx/maestria-en-direccion-e-ingenieria-de-software) at [UTEL](https://utel.edu.mx)',
    ],
    cv: 'https://cv.nivermtz.dev/en',
  },
};
