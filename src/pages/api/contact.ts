import type { APIRoute } from 'astro';
import { FORMSPREE_ENDPOINT } from 'astro:env/server';
import { crearLimite, json, leerCuerpo } from '../../lib/api';

export const prerender = false;

const excedeLimite = crearLimite(5, 10 * 60 * 1000);
const esCorreo = (valor: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!FORMSPREE_ENDPOINT) {
    console.error('[contact] Falta FORMSPREE_ENDPOINT');
    return json({ success: false, message: 'Contact form not configured' }, 500);
  }

  const body = await leerCuerpo(request);
  const texto = (campo: string) => String(body[campo] ?? '').trim();
  const name = texto('name');
  const email = texto('email');
  const message = texto('message');

  // Honeypot: una persona nunca llena este campo. Fingimos éxito y descartamos.
  if (texto('botcheck')) return json({ success: true });

  const valido =
    name.length >= 2 && name.length <= 100 &&
    esCorreo(email) && email.length <= 150 &&
    message.length >= 10 && message.length <= 5000;
  if (!valido) return json({ success: false, message: 'Invalid form data' }, 422);
  if (excedeLimite(clientAddress)) return json({ success: false, message: 'Too many requests' }, 429);

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Nuevo mensaje desde nivermtz.dev — ${name}`,
        _replyto: email,
      }),
    });
    if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
    return json({ success: true });
  } catch (error) {
    console.error('[contact]', error);
    return json({ success: false, message: 'Upstream error' }, 502);
  }
};
