import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from './i18n';

type DatosProyecto = CollectionEntry<'proyectos'>['data'];
type DatosNota = CollectionEntry<'notas'>['data'];

interface Ficha<Datos, Entrada> {
  id: string;
  data: Datos;
  body?: string;
  /** El archivo del que sale el texto libre, para `render()`. */
  entrada: Entrada;
  /** true = la página está en inglés, pero esta ficha solo existe en español. */
  sinTraducir: boolean;
}
export type Proyecto = Ficha<DatosProyecto, CollectionEntry<'proyectos'> | CollectionEntry<'proyectosEn'>>;
export type Nota = Ficha<DatosNota, CollectionEntry<'notas'> | CollectionEntry<'notasEn'>>;

/** Secciones en las que aparece. Un destacado del archivo sale también en Casos de Estudio. */
export const secciones = ({ categoria, destacado }: Pick<DatosProyecto, 'categoria' | 'destacado'>): string[] =>
  categoria === 'archivo' && destacado ? ['caso', 'archivo'] : [categoria];

/** La versión en inglés solo trae textos: años, links e imágenes salen de la ficha en español. */
export async function getProyectos(idioma: Idioma): Promise<Proyecto[]> {
  const fichas = await getCollection('proyectos');
  const ingles = new Map((await getCollection('proyectosEn')).map((e) => [e.id, e]));
  return fichas
    .map((ficha): Proyecto => {
      const traducida = idioma === 'en' ? ingles.get(ficha.id) : undefined;
      if (!traducida) {
        return { id: ficha.id, data: ficha.data, body: ficha.body, entrada: ficha, sinTraducir: idioma === 'en' };
      }
      const { pies, ...textos } = traducida.data;
      const capturas = ficha.data.capturas.map((c, i) => ({ ...c, pie: pies[i] ?? c.pie }));
      return {
        id: ficha.id,
        data: { ...ficha.data, ...textos, capturas },
        body: traducida.body,
        entrada: traducida,
        sinTraducir: false,
      };
    })
    .sort((a, b) => b.data.anio - a.data.anio || a.data.titulo.localeCompare(b.data.titulo));
}

export async function getNotas(idioma: Idioma): Promise<Nota[]> {
  const notas = await getCollection('notas');
  const ingles = new Map((await getCollection('notasEn')).map((e) => [e.id, e]));
  return notas
    .map((nota): Nota => {
      const traducida = idioma === 'en' ? ingles.get(nota.id) : undefined;
      return {
        id: nota.id,
        data: { ...nota.data, ...traducida?.data },
        body: (traducida ?? nota).body,
        entrada: traducida ?? nota,
        sinTraducir: idioma === 'en' && !traducida,
      };
    })
    .sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}
