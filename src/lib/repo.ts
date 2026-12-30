/**
 * Lee datos públicos de un repo (lenguajes, última actualización) al compilar.
 *
 * Nunca rompe el build: si el proveedor no se reconoce, falta el token o la red
 * falla, devuelve null y la ficha se muestra solo con lo que tiene escrito.
 */
export interface DatosRepo {
  lenguajes: string[];
  actualizado: Date;
  privado: boolean;
}

export interface UbicacionRepo {
  proveedor: 'github' | 'gitlab';
  origen: string;
  ruta: string;
}

type Tokens = { github?: string; gitlab?: string };

export function ubicarRepo(url: string): UbicacionRepo | null {
  const { hostname, origin, pathname } = new URL(url);
  const ruta = pathname.replace(/^\/+|\/+$/g, '').replace(/\.git$/, '');
  if (ruta.split('/').length < 2) return null;
  if (hostname === 'github.com') return { proveedor: 'github', origen: origin, ruta };
  // gitlab.com y las instancias propias tipo gitlab.empresa.com
  if (hostname === 'gitlab.com' || hostname.startsWith('gitlab.')) {
    return { proveedor: 'gitlab', origen: origin, ruta };
  }
  return null;
}

async function pedir(url: string, headers: Record<string, string>) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** Hasta 3 lenguajes, del más usado al menos usado. */
function principales(lenguajes: Record<string, number>): string[] {
  return Object.entries(lenguajes)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([nombre]) => nombre);
}

async function consultar(repo: UbicacionRepo, tokens: Tokens): Promise<DatosRepo> {
  if (repo.proveedor === 'github') {
    const base = `https://api.github.com/repos/${repo.ruta}`;
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio-build',
    };
    if (tokens.github) headers.Authorization = `Bearer ${tokens.github}`;
    const [info, lenguajes] = await Promise.all([pedir(base, headers), pedir(`${base}/languages`, headers)]);
    return {
      lenguajes: principales(lenguajes),
      actualizado: new Date(info.pushed_at),
      privado: info.private,
    };
  }

  const base = `${repo.origen}/api/v4/projects/${encodeURIComponent(repo.ruta)}`;
  // El token solo se manda a gitlab.com, no a cualquier dominio escrito en una ficha.
  const headers: Record<string, string> =
    tokens.gitlab && repo.origen === 'https://gitlab.com' ? { 'PRIVATE-TOKEN': tokens.gitlab } : {};
  const [info, lenguajes] = await Promise.all([pedir(base, headers), pedir(`${base}/languages`, headers)]);
  return {
    lenguajes: principales(lenguajes),
    actualizado: new Date(info.last_activity_at),
    // Sin sesión, GitLab solo responde repos públicos y omite "visibility".
    privado: (info.visibility ?? 'public') !== 'public',
  };
}

export async function leerRepo(
  url: string,
  tokens: Tokens = { github: process.env.GITHUB_TOKEN, gitlab: process.env.GITLAB_TOKEN },
): Promise<DatosRepo | null> {
  const repo = ubicarRepo(url);
  if (!repo) return null;
  try {
    return await consultar(repo, tokens);
  } catch (error) {
    console.warn(`[repo] Sin datos de ${url}: ${error instanceof Error ? error.message : error}`);
    return null;
  }
}
