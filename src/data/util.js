import { getCollection } from 'astro:content';

export const fotoUrl = (arquivo, largura = 1600) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=${largura}`;
export const commonsPagina = (arquivo) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo)}`;

export const tempoLeitura = (texto) => Math.max(1, Math.round(texto.split(/\s+/).filter(Boolean).length / 200));

export async function historias() {
  const todas = await getCollection('historias', ({ data }) => !data.rascunho);
  return todas
    .map((h) => ({ ...h, minutos: tempoLeitura(h.body ?? '') }))
    .sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}

export const dataExtenso = (d) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
