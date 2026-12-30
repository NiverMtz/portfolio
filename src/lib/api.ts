/** Utilidades compartidas por las rutas de /api. */
export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

export async function leerCuerpo(request: Request): Promise<Record<string, unknown>> {
  const body = await request.json().catch(() => null);
  return body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
}

/**
 * Límite por IP dentro de cada instancia. Es una primera barrera, no una garantía:
 * cada instancia del servidor lleva su propia cuenta.
 */
export function crearLimite(maximo: number, ventanaMs: number) {
  const visitas = new Map<string, number[]>();
  return (ip: string): boolean => {
    const ahora = Date.now();
    if (visitas.size > 5000) visitas.clear();
    const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < ventanaMs);
    recientes.push(ahora);
    visitas.set(ip, recientes);
    return recientes.length > maximo;
  };
}
