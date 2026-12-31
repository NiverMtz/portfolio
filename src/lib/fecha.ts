export const fecha = (valor: Date, locale: string): string =>
  valor.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "2026", o "2022–2026" si la ficha tiene `desde`. */
export const periodo = ({ desde, anio }: { desde?: number; anio: number }): string =>
  desde ? `${desde}–${anio}` : `${anio}`;
