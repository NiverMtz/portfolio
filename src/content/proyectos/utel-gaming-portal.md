---
titulo: UTEL Gaming Portal
anio: 2025
categoria: caso
resumen: Portal de cultura gaming para la comunidad de UTEL, con un generador de documentos de diseño de videojuegos (GDD) asistido por IA.
stack: [Vue.js, PrimeVue, Node.js, OpenAI API]
rol: Desarrollo frontend
tipo: App web · Servicio social
reto: Dar a la comunidad gamer de la universidad un solo lugar para noticias y torneos, y automatizar con IA la creación de GDDs como valor diferencial.
hice:
  - Construí la interfaz responsiva con Vue 3, Vite y PrimeVue, con vistas de inicio, noticias, torneos, equipo y generador de GDD.
  - Conecté noticias y equipo a una API REST con Axios, para que su contenido no viva dentro del código.
  - Armé el generador de GDD con un formulario validado con Zod que pide plataforma, género, arte y motor, y entrega el documento en PDF.
  - Preparé la página del primer torneo de League of Legends, con sus reglas y el registro de equipos.
resultado: Prueba de concepto desplegada y presentada ante la comunidad académica en las conferencias de fin de ciclo, como propuesta de servicio social técnico.
portada: ../../assets/proyectos/utel-gaming-portal.jpg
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
