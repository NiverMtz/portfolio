import { expect, test } from 'vitest';
import { partirEnlaces, sinEnlaces } from '../src/lib/enlaces';

test('separa los links del texto', () => {
  const texto = '[Analista](https://a.co) en [B](/b) (2026)';
  expect(partirEnlaces(texto)).toEqual([
    { texto: 'Analista', href: 'https://a.co' },
    { texto: ' en ' },
    { texto: 'B', href: '/b' },
    { texto: ' (2026)' },
  ]);
  expect(sinEnlaces(texto)).toBe('Analista en B (2026)');
  expect(partirEnlaces('sin links')).toEqual([{ texto: 'sin links' }]);
});
