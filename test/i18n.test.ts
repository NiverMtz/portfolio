import { expect, test } from 'vitest';
import { crearPrompt } from '../src/lib/chat';
import { idiomaDe, rutaEn, sinIdioma } from '../src/lib/i18n';

test('pasa de un idioma a otro sin perder la página', () => {
  expect(['/', '/en', '/en/proyectos', '/entrada'].map(idiomaDe)).toEqual(['es', 'en', 'en', 'es']);
  expect(['/', '/en', '/en/', '/en/proyectos/x', '/entrada'].map(sinIdioma)).toEqual(['/', '/', '/', '/proyectos/x', '/entrada']);
  expect([rutaEn('es', '/notas'), rutaEn('en', '/notas'), rutaEn('en', '/')]).toEqual(['/notas', '/en/notas', '/en']);
});

test('el prompt lleva el perfil y los links del idioma', () => {
  const ingles = crearPrompt([], 'en');
  expect(ingles).toContain('por defecto, en inglés');
  expect(ingles).toContain('nivermtz.dev/en/contacto');
  expect(ingles).toContain('https://cv.nivermtz.dev/en');
  expect(crearPrompt([], 'es')).toContain('nivermtz.dev/contacto');
});
