import type { APIRoute } from 'astro';
import { ANTHROPIC_API_KEY, FORMSPREE_ENDPOINT } from 'astro:env/server';
import { json } from '../../lib/api';

export const prerender = false;

/** Dice si este despliegue tiene sus variables. Nunca muestra sus valores. */
export const GET: APIRoute = () =>
  json(
    { ANTHROPIC_API_KEY: Boolean(ANTHROPIC_API_KEY), FORMSPREE_ENDPOINT: Boolean(FORMSPREE_ENDPOINT) },
    200,
    { 'Cache-Control': 'no-store' },
  );
