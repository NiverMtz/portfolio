import { afterEach, expect, test, vi } from 'vitest';
import { leerRepo, ubicarRepo } from '../src/lib/repo';

afterEach(() => vi.unstubAllGlobals());

const responder = (rutas: Record<string, unknown>) => {
  const fetch = vi.fn(async (url: string, _init: { headers: Record<string, string> }) =>
    url in rutas ? Response.json(rutas[url]) : new Response('', { status: 404 }),
  );
  vi.stubGlobal('fetch', fetch);
  return fetch;
};

test('reconoce GitHub, GitLab, subgrupos e instancias propias', () => {
  expect(ubicarRepo('https://github.com/a/b.git')).toMatchObject({ proveedor: 'github', ruta: 'a/b' });
  expect(ubicarRepo('https://gitlab.com/a/sub/b/')).toMatchObject({ proveedor: 'gitlab', ruta: 'a/sub/b' });
  expect(ubicarRepo('https://gitlab.empresa.com/a/b')?.origen).toBe('https://gitlab.empresa.com');
  expect(ubicarRepo('https://bitbucket.org/a/b')).toBeNull();
  expect(ubicarRepo('https://github.com/a')).toBeNull();
});

test('lee un repo privado de GitHub con token', async () => {
  const fetch = responder({
    'https://api.github.com/repos/a/b': { pushed_at: '2025-03-27T00:22:05Z', private: true },
    'https://api.github.com/repos/a/b/languages': { CSS: 1, Vue: 30, JavaScript: 9, HTML: 2 },
  });
  const datos = await leerRepo('https://github.com/a/b', { github: 'tok' });
  expect(datos).toEqual({
    lenguajes: ['Vue', 'JavaScript', 'HTML'],
    actualizado: new Date('2025-03-27T00:22:05Z'),
    privado: true,
  });
  expect(fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer tok');
});

test('lee GitLab y solo manda el token a gitlab.com', async () => {
  const api = '/api/v4/projects/a%2Fb';
  const info = { last_activity_at: '2026-01-02T00:00:00Z' };
  const fetch = responder({
    [`https://gitlab.com${api}`]: info,
    [`https://gitlab.com${api}/languages`]: { Go: 100 },
    [`https://gitlab.otro.com${api}`]: info,
    [`https://gitlab.otro.com${api}/languages`]: { Go: 100 },
  });
  const datos = await leerRepo('https://gitlab.com/a/b', { gitlab: 'tok' });
  expect(datos).toMatchObject({ lenguajes: ['Go'], privado: false });
  expect(fetch.mock.calls[0][1].headers).toEqual({ 'PRIVATE-TOKEN': 'tok' });
  await leerRepo('https://gitlab.otro.com/a/b', { gitlab: 'tok' });
  expect(fetch.mock.calls[2][1].headers).toEqual({});
});

test('si el proveedor falla, devuelve null en lugar de romper el build', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  responder({});
  expect(await leerRepo('https://github.com/a/b', {})).toBeNull();
});
