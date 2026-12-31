---
resumen: Gaming culture portal for the UTEL community, with an AI-assisted generator of game design documents (GDDs).
rol: Full stack development
tipo: Web app · University social service
reto: Full stack architecture with Vue.js and a backend that integrates the Gemini API and Google Sheets, to structure GDDs from prompts in real time.
hice:
  - Built the responsive interface with Vue 3, Vite and PrimeVue, with home, news, tournaments, team and GDD generator views.
  - Built the API with Node.js and Express, which reads news and team from Google Sheets so their content doesn’t live inside the code.
  - Built the GDD generator with a Zod-validated form that asks for platform, genre, art and engine; the API generates the proposal with Gemini and delivers the document as a PDF.
  - Prepared the page for the first League of Legends tournament, with its rules and team registration.
resultado: Deployed as a functional POC and validated at university conferences.
pies:
  - Home
  - First tournament
  - GDD generator
  - Summary before generating
---
