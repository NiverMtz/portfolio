import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoData {
  title: string;
  description: string;
  /** Ruta del recurso (p. ej. `/projects`). Se resuelve contra el origin. */
  path?: string;
  /** Ruta o URL de la imagen de previsualización. Se resuelve contra el origin. */
  image?: string;
  imageAlt?: string;
}

const SITE_NAME = 'Niver Martínez — Portfolio';
const CANONICAL_ORIGIN = 'https://nivermtz.dev';
const DEFAULT_IMAGE = '/assets/img/portfolio-niver-mtz-desktop.png';

/**
 * Mantiene sincronizados el `<title>` y las etiquetas Open Graph / Twitter Card
 * al navegar entre rutas (SPA). Los buscadores y crawlers sociales que no
 * ejecutan JS leen las etiquetas estáticas de `index.html`; este servicio cubre
 * la navegación en cliente y los crawlers que sí renderizan (p. ej. Google).
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly doc: Document,
  ) {}

  update(data: SeoData): void {
    const url = this.toAbsolute(data.path ?? this.doc.location?.pathname ?? '/');
    const image = this.toAbsolute(data.image ?? DEFAULT_IMAGE);
    const imageAlt = data.imageAlt ?? data.title;

    this.title.setTitle(data.title);

    const tags: Record<string, string> = {
      description: data.description,
      'og:type': 'website',
      'og:site_name': SITE_NAME,
      'og:title': data.title,
      'og:description': data.description,
      'og:url': url,
      'og:locale': 'es_MX',
      'og:image': image,
      'og:image:alt': imageAlt,
      'twitter:card': 'summary_large_image',
      'twitter:title': data.title,
      'twitter:description': data.description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt,
    };

    for (const [key, content] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: key, content }, `${attr}='${key}'`);
    }

    this.setCanonical(url);
  }

  private toAbsolute(value: string): string {
    if (/^https?:\/\//.test(value)) {
      return value;
    }
    const origin = this.publicOrigin();
    return `${origin}${value.startsWith('/') ? '' : '/'}${value}`;
  }

  private publicOrigin(): string {
    const origin = this.doc.location?.origin ?? '';
    return origin && !/localhost|127\.0\.0\.1/.test(origin) ? origin : CANONICAL_ORIGIN;
  }

  private setCanonical(href: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
