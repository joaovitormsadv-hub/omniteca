// Executar depois de npm run build. Não faz requisições à internet.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { SITE } from '../src/config.js';

const ler = (nome) => readFileSync('dist/' + nome, 'utf8');
const listar = (xml) => Array.from(ler(xml).matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
const origem = new URL(SITE.url).origin;
const mapa = listar('sitemap-index.xml').flatMap((u) => listar(new URL(u).pathname.slice(1)));
const titulos = new Set();
const indexaveis = new Set();
const historias = new Set();
let links = 0;
assert(ler('robots.txt').includes('Sitemap: ' + origem + '/sitemap-index.xml'));
for (const arq of readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const html = ler(arq);
  const caminho = '/' + arq.replaceAll('\\', '/').replace(/index\.html$/, '');
  const url = origem + caminho;
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, arq + ': confira o H1');
  const titulo = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(titulo && !titulos.has(titulo), arq + ': título ausente ou repetido');
  titulos.add(titulo);
  const privado = ['/404.html', '/colecao/'].includes(caminho);
  assert.equal(/<meta name="robots" content="noindex/.test(html), privado, arq);
  if (!privado) {
    indexaveis.add(url);
    assert(html.includes('rel="canonical" href="' + url + '"'), arq + ': endereço canônico');
    assert(/name="description" content="[^"]+"/.test(html), arq + ': descrição');
  }
  for (const [, href] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g)) {
    const alvo = new URL(href, origem);
    const arquivo = alvo.pathname.slice(1) + (alvo.pathname.endsWith('/') ? 'index.html' : '');
    assert(existsSync('dist/' + arquivo), arq + ' → ' + href);
    if (alvo.hash) assert(ler(arquivo).includes('id="' + alvo.hash.slice(1) + '"'), href);
    links++;
  }
  for (const [, img] of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) {
    assert(existsSync('dist' + img), arq + ': ' + img);
  }
  const dados = Array.from(html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
  if (html.includes('property="og:type" content="article"')) {
    const artigo = dados.find(d => d['@type'] === 'Article');
    assert.equal(artigo?.url, url, arq);
    assert(artigo.headline && new Set(artigo.citation).size >= 2 && artigo.datePublished, arq);
    const caminhoDaMateria = dados.find(d => d['@type'] === 'BreadcrumbList');
    assert.equal(caminhoDaMateria?.itemListElement.at(-1).item, url, arq);
    if (artigo.image) {
      const imagem = artigo.image[0];
      assert(html.includes('property="og:image" content="' + imagem + '"'), arq);
      if (new URL(imagem).origin === origem) assert(existsSync('dist' + new URL(imagem).pathname), imagem);
    }
    assert(artigo.author?.url && html.includes('href="/sobre/#redacao"'), arq + ': autoria');
    assert(html.includes('property="article:published_time"'), arq + ': data');
    assert(ler('index.html').includes('href="' + caminho + '"'), arq + ': falta na capa');
    historias.add(url);
  }
}
assert.deepEqual(new Set(mapa), indexaveis, 'Confira os endereços do sitemap');
assert.equal(mapa.length, indexaveis.size, 'URLs repetidas no sitemap');
const rss = ler('rss.xml');
for (const url of historias) assert(rss.includes('<link>' + url + '</link>'), 'Falta no RSS: ' + url);
console.log('OK:', titulos.size, 'páginas,', historias.size, 'histórias,', mapa.length, 'URLs no sitemap e', links, 'links internos.');
