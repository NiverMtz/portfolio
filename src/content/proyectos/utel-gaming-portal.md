---
titulo: UTEL Gaming Portal
anio: 2025
categoria: caso
resumen: Portal de cultura gaming para la comunidad de UTEL, con un generador de documentos de diseño de videojuegos (GDD) asistido por IA.
stack: [Vue.js, PrimeVue, Node.js, Express, Gemini API, Google Sheets]
rol: Desarrollo full stack
tipo: App web · Servicio social
reto: Arquitectura full stack con Vue.js y un backend que integra la API de Gemini y Google Sheets, para estructurar GDDs desde prompts en tiempo real.
hice:
  - Construí la interfaz responsiva con Vue 3, Vite y PrimeVue, con vistas de inicio, noticias, torneos, equipo y generador de GDD.
  - Construí la API con Node.js y Express, que lee noticias y equipo desde Google Sheets para que su contenido no viva dentro del código.
  - Armé el generador de GDD con un formulario validado con Zod que pide plataforma, género, arte y motor; la API genera la propuesta con Gemini y entrega el documento en PDF.
  - Preparé la página del primer torneo de League of Legends, con sus reglas y el registro de equipos.
resultado: Desplegado como POC funcional y validado en conferencias universitarias.
portada: ../../assets/proyectos/utel-gaming-portal.jpg
encuadre: completo
capturas:
  - imagen: ../../assets/proyectos/utel-inicio.jpg
    pie: Inicio
  - imagen: ../../assets/proyectos/utel-torneo.jpg
    pie: Primer torneo
  - imagen: ../../assets/proyectos/utel-gdd.jpg
    pie: Generador de GDD
  - imagen: ../../assets/proyectos/utel-gdd-resumen.jpg
    pie: Resumen antes de generar
demo: https://utel-gamming-portal.vercel.app
repo: https://github.com/NiverMtz/utel-gamming-portal
---
