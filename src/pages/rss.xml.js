import rss from '@astrojs/rss';
import { historias } from '../data/util.js';
import { SITE } from '../config.js';

export async function GET(context) {
  const todas = await historias();
  return rss({
    title: SITE.nome,
    description: SITE.descricao,
    site: context.site,
    items: todas.map((h) => ({ title: h.data.titulo, description: h.data.linhaFina, pubDate: h.data.data, link: `/${h.id}/` })),
    customData: '<language>pt-br</language>',
  });
}
