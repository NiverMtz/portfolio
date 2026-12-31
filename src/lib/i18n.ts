/** Idiomas del sitio: español en la raíz e inglés en /en. */
export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

const es = {
  locale: 'es-MX',
  saltar: 'Saltar al contenido',
  idioma: 'Idioma',
  temaOscuro: 'Tema oscuro',
  irInicio: 'nivmtz, ir al inicio',
  descargarCV: 'Descargar CV',
  escribeme: 'Escríbeme',
  soloEn: 'Solo en español',

  navPrincipal: 'Principal',
  navMovil: 'Navegación móvil',
  navRuta: 'Ruta',
  inicio: 'Inicio',
  proyectos: 'Proyectos',
  notas: 'Notas',
  notasLargo: 'Bitácora / Notas',
  laboratorio: 'Laboratorio',
  lab: 'Lab',
  contacto: 'Contacto',

  perfil: 'Perfil',
  foto: 'Foto de Niver Martínez',
  ahoraMismo: 'Ahora mismo',

  filtrar: 'Filtrar',
  todo: 'Todo',
  casos: 'Casos de Estudio',
  notasBlog: 'Notas / Blog',
  archivo: 'Archivo (2020-2023)',
  sinNotas: 'Todavía no hay notas publicadas.',
  verProyectos: 'Ver proyectos',
  verTodosProyectos: 'Ver todos los proyectos',
  verTodo: 'Ver todo',
  miscelanea: 'Laboratorio / Miscelánea',

  proyectosIntro: 'Casos de estudio recientes y el archivo de mis primeros proyectos.',
  notasIntro: 'Lo que voy aprendiendo y construyendo.',
  laboratorioIntro: 'Experimentos, prácticas y miscelánea.',

  reto: 'Reto',
  impacto: 'Impacto',
  ficha: 'Ficha',
  fichaDe: 'Proyecto',
  fichaLargo: 'Ficha del proyecto',
  anio: 'Año',
  anios: 'Años',
  rol: 'Rol',
  tipo: 'Tipo',
  codigo: 'Código',
  activo: 'Activo',
  ultimoCambio: 'Último cambio:',
  verDemo: 'Ver demo',
  verCodigo: 'Ver código',
  arquitectura: 'Arquitectura:',
  portadaDe: 'Portada de',
  elReto: 'El reto',
  queHice: 'Qué hice',
  resultado: 'Resultado',
  capturas: 'Capturas',
  ampliar: 'Ampliar:',
  saberMas: '¿Quieres saber más de este proyecto?',
  preguntaleAlChat: 'Pregúntale al Chat LLM',
  cuentameMas: 'Cuéntame más sobre',
  entreProyectos: 'Entre proyectos',
  volverProyectos: 'Volver a Proyectos',
  siguiente: 'Siguiente:',

  contactoIntro: '¿Tienes un proyecto en mente o quieres trabajar juntos? Escríbeme y te responderé pronto.',
  nombre: 'Nombre completo',
  correo: 'Correo electrónico',
  correoEjemplo: 'tu@correo.com',
  mensaje: 'Mensaje',
  mensajeEjemplo: 'Cuéntame en qué puedo ayudarte...',
  enviarMensaje: 'Enviar mensaje',
  enviando: 'Enviando...',
  enviado: '¡Gracias por escribir! Te responderé pronto.',
  noEnviado: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por LinkedIn.',

  chatBoton: 'Chat IA',
  chatBuscar: 'Pregúntame / Chat LLM',
  preguntar: 'Preguntar',
  chatTitulo: 'Pregúntame',
  cerrar: 'Cerrar',
  chatHola: 'Hola, soy el asistente del portafolio. Puedo contarte sobre los proyectos, el stack y la experiencia de Niver.',
  chatSugerencias: ['¿Qué stack usa?', 'Experiencia con Angular'],
  chatContactar: 'Contactar a Niver',
  chatPregunta: 'Tu pregunta',
  chatEjemplo: 'Escribe tu pregunta…',
  enviar: 'Enviar',
  chatAviso: 'Respuestas generadas por IA. Pueden contener errores.',
  chatEscribiendo: 'Escribiendo…',
  chatVerMas: 'Ver más...',
  chatError: 'No pude responder ahora mismo. Inténtalo de nuevo o escríbele a Niver.',
  chatIrContacto: 'Ir a contacto',
};

/** Al tener el mismo tipo que `es`, si falta una traducción `npm run check` avisa. */
const en: typeof es = {
  locale: 'en-US',
  saltar: 'Skip to content',
  idioma: 'Language',
  temaOscuro: 'Dark theme',
  irInicio: 'nivmtz, go to home',
  descargarCV: 'Download CV',
  escribeme: 'Write to me',
  soloEn: 'In Spanish',

  navPrincipal: 'Main',
  navMovil: 'Mobile navigation',
  navRuta: 'Breadcrumb',
  inicio: 'Home',
  proyectos: 'Projects',
  notas: 'Notes',
  notasLargo: 'Log / Notes',
  laboratorio: 'Laboratory',
  lab: 'Lab',
  contacto: 'Contact',

  perfil: 'Profile',
  foto: 'Photo of Niver Martínez',
  ahoraMismo: 'Right now',

  filtrar: 'Filter',
  todo: 'All',
  casos: 'Case Studies',
  notasBlog: 'Notes / Blog',
  archivo: 'Archive (2020-2023)',
  sinNotas: 'No notes published yet.',
  verProyectos: 'View projects',
  verTodosProyectos: 'View all projects',
  verTodo: 'View all',
  miscelanea: 'Laboratory / Miscellaneous',

  proyectosIntro: 'Recent case studies and the archive of my first projects.',
  notasIntro: 'What I’m learning and building.',
  laboratorioIntro: 'Experiments, practice projects and miscellaneous work.',

  reto: 'Challenge',
  impacto: 'Impact',
  ficha: 'Facts',
  fichaDe: 'Project',
  fichaLargo: 'Project facts',
  anio: 'Year',
  anios: 'Years',
  rol: 'Role',
  tipo: 'Type',
  codigo: 'Code',
  activo: 'Active',
  ultimoCambio: 'Last change:',
  verDemo: 'View demo',
  verCodigo: 'View code',
  arquitectura: 'Architecture:',
  portadaDe: 'Cover image of',
  elReto: 'The challenge',
  queHice: 'What I did',
  resultado: 'Outcome',
  capturas: 'Screenshots',
  ampliar: 'Enlarge:',
  saberMas: 'Want to know more about this project?',
  preguntaleAlChat: 'Ask the LLM Chat',
  cuentameMas: 'Tell me more about',
  entreProyectos: 'Between projects',
  volverProyectos: 'Back to Projects',
  siguiente: 'Next:',

  contactoIntro: 'Do you have a project in mind, or want to work together? Write to me and I’ll get back to you soon.',
  nombre: 'Full name',
  correo: 'Email',
  correoEjemplo: 'you@email.com',
  mensaje: 'Message',
  mensajeEjemplo: 'Tell me how I can help...',
  enviarMensaje: 'Send message',
  enviando: 'Sending...',
  enviado: 'Thanks for writing! I’ll get back to you soon.',
  noEnviado: 'The message could not be sent. Try again or reach me on LinkedIn.',

  chatBoton: 'AI Chat',
  chatBuscar: 'Ask me / LLM Chat',
  preguntar: 'Ask',
  chatTitulo: 'Ask me',
  cerrar: 'Close',
  chatHola: 'Hi, I’m the portfolio assistant. I can tell you about Niver’s projects, stack and experience.',
  chatSugerencias: ['What’s the stack?', 'Angular experience'],
  chatContactar: 'Contact Niver',
  chatPregunta: 'Your question',
  chatEjemplo: 'Type your question…',
  enviar: 'Send',
  chatAviso: 'AI-generated answers. They may contain mistakes.',
  chatEscribiendo: 'Typing…',
  chatVerMas: 'View more...',
  chatError: 'I can’t answer right now. Try again or write to Niver.',
  chatIrContacto: 'Go to contact',
};

export const textos = { es, en };

const PREFIJO = /^\/en(?=\/|$)/;

export const idiomaDe = (pathname: string): Idioma => (PREFIJO.test(pathname) ? 'en' : 'es');

/** Quita el idioma: `/en/proyectos` da `/proyectos`. */
export const sinIdioma = (pathname: string): string => pathname.replace(PREFIJO, '') || '/';

/** Agrega el idioma a una ruta escrita en español: `/proyectos` da `/en/proyectos`. */
export const rutaEn = (idioma: Idioma, ruta: string): string =>
  idioma === 'es' ? ruta : `/en${ruta === '/' ? '' : ruta}`;

/** Lo que necesita un componente para hablar en el idioma de su página. */
export function usarIdioma(url: URL) {
  const idioma = idiomaDe(url.pathname);
  return {
    idioma,
    t: textos[idioma],
    ruta: (ruta: string) => rutaEn(idioma, ruta),
    /** Ruta actual sin idioma, para marcar la sección activa. */
    actual: sinIdioma(url.pathname),
  };
}

/** Para `getStaticPaths` en las páginas de `[...lang]`. */
export const parametro = (idioma: Idioma) => (idioma === 'es' ? undefined : idioma);
export const rutasPorIdioma = () => idiomas.map((idioma) => ({ params: { lang: parametro(idioma) } }));
