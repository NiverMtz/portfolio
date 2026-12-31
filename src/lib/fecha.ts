const formato = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const fecha = (valor: Date): string => formato.format(valor);

/** "2026", o "2022–2026" si la ficha tiene `desde`. */
export const periodo = ({ desde, anio }: { desde?: number; anio: number }): string =>
  desde ? `${desde}–${anio}` : `${anio}`;
