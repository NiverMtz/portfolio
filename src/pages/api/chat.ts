import type { APIRoute } from 'astro';
import { ANTHROPIC_API_KEY } from 'astro:env/server';
import { crearLimite, json, leerCuerpo } from '../../lib/api';
import { crearPrompt, limpiarMensajes } from '../../lib/chat';
import { getProyectos } from '../../lib/proyectos';

export const prerender = false;

const MODELO = 'claude-haiku-4-5';
const MAX_TOKENS = 512;
const excedeLimite = crearLimite(15, 10 * 60 * 1000);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!ANTHROPIC_API_KEY) {
    console.error('[chat] Falta ANTHROPIC_API_KEY');
    return json({ success: false, message: 'Chat not configured' }, 500);
  }

  const cuerpo = await leerCuerpo(request);
  const idioma = cuerpo.idioma === 'en' ? 'en' : 'es';
  const messages = limpiarMensajes(cuerpo.messages);
  if (messages.at(-1)?.role !== 'user') {
    return json({ success: false, message: 'Invalid conversation' }, 422);
  }
  if (excedeLimite(clientAddress)) {
    return json({ success: false, message: 'Too many requests' }, 429);
  }

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODELO,
        max_tokens: MAX_TOKENS,
        system: [
          { type: 'text', text: crearPrompt(await getProyectos(idioma), idioma), cache_control: { type: 'ephemeral' } },
        ],
        messages,
      }),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);

    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const reply = (data.content ?? [])
      .filter((b) => b.type === 'text' && b.text)
      .map((b) => b.text)
      .join('\n')
      .trim();
    if (!reply) throw new Error('Respuesta vacía');
    return json({ success: true, reply });
  } catch (error) {
    console.error('[chat]', error);
    return json({ success: false, message: 'Upstream error' }, 502);
  }
};
