const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Parte un texto con links tipo Markdown, `[texto](url)`, en tramos con y sin link. */
export function partirEnlaces(texto: string): { texto: string; href?: string }[] {
  const tramos: { texto: string; href?: string }[] = [];
  let fin = 0;
  for (const m of texto.matchAll(LINK)) {
    if (m.index > fin) tramos.push({ texto: texto.slice(fin, m.index) });
    tramos.push({ texto: m[1], href: m[2] });
    fin = m.index + m[0].length;
  }
  if (fin < texto.length) tramos.push({ texto: texto.slice(fin) });
  return tramos;
}

export const sinEnlaces = (texto: string): string => texto.replace(LINK, '$1');
