import { getCollection, type CollectionEntry } from 'astro:content';

export type Proyecto = CollectionEntry<'proyectos'>;
export type Nota = CollectionEntry<'notas'>;

export async function getProyectos(): Promise<Proyecto[]> {
  const todos = await getCollection('proyectos');
  return todos.sort((a, b) => b.data.anio - a.data.anio || a.data.titulo.localeCompare(b.data.titulo));
}

export async function getNotas(): Promise<Nota[]> {
  const todas = await getCollection('notas');
  return todas.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}
