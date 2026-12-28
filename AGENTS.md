# AGENTS.md: instruções para o ChatGPT / Codex

Este arquivo explica o projeto para quem for editar o site com o ChatGPT (Codex). Leia tudo antes de mudar qualquer coisa.

## O que é a Omniteca

A Omniteca (https://aomniteca.com.br, lema "O mundo inteiro cabe aqui.") é um gabinete de curiosidades em forma de site: histórias curtas e verdadeiras de **história**, **ciência** e **expedições**, em português do Brasil, para o público em geral. O dono é o João, que não é programador: explique tudo em português simples, passo a passo.

- Canal do YouTube: https://www.youtube.com/@Omnitec4
- Versão original do site (referência de visual): https://omniteca.joaovitorms-adv.chatgpt.site

## Como o projeto funciona

- Site estático feito em **Astro 5** (Node 20+).
- Hospedagem: **Cloudflare Workers** (configuração em `wrangler.jsonc`). O Cloudflare está ligado a este repositório: **cada push na branch `main` publica o site sozinho** (build `npm run build`, deploy `npx wrangler deploy`). Por isso, só faça push na `main` quando o João aprovar.
- As histórias são arquivos Markdown em `src/content/historias/`. Cada arquivo vira a página `/<nome-do-arquivo>/`.

Comandos:

```bash
npm ci           # instala as dependências
npm run dev      # abre o site em http://localhost:4321
npm run build    # gera a pasta dist/ (precisa passar sem erro antes de qualquer push)
```

## Mapa dos arquivos

| Arquivo ou pasta | O que é |
|---|---|
| `src/config.js` | Nome, endereço (`url`), YouTube e as 3 categorias (nome e cor) |
| `src/styles/global.css` | Todo o visual: cores, fontes, espaçamentos, cartões, topo, rodapé |
| `src/layouts/Base.astro` | Estrutura de todas as páginas: `<head>` (SEO), topo com menu, gaveta, rodapé e o script da coleção |
| `src/components/` | Peças reutilizadas: `Logo.astro`, `Capa.astro` (foto ou capa colorida), `Cartao.astro`, `Guardar.astro` |
| `src/pages/index.astro` | Página inicial: história em destaque, filtros e grade de histórias |
| `src/pages/[slug].astro` | Página de cada história |
| `src/pages/categoria/[cat].astro` | Página de cada categoria |
| `src/pages/colecao.astro` | "Minha coleção" (histórias guardadas no navegador, em `localStorage`, chave `omniteca:colecao`) |
| `src/pages/sobre.astro`, `src/pages/404.astro` | Sobre e página de erro |
| `src/pages/rss.xml.js`, `src/pages/robots.txt.js` | RSS e robots; o sitemap é gerado pelo `@astrojs/sitemap` |
| `src/content.config.ts` | Formato obrigatório do cabeçalho das histórias (o build falha se não seguir) |
| `public/` | Arquivos servidos como estão: `favicon.svg`, `og.png` (imagem de compartilhamento) |
| `wrangler.jsonc` | Configuração do Cloudflare. Não altere sem necessidade |

## Visual: seguir a arte original

A versão atual segue o visual aprovado. Preserve a identidade, a marca, a ordem, as fontes e as cores. Não restaure layouts de branches antigas.
- Mantenha as funções que já existem: filtros por categoria, "Minha coleção" (botão Guardar), gaveta com "história aleatória", páginas de categoria, SEO (título, descrição, Open Graph, dados estruturados), sitemap e RSS.
- Imagens novas (logo, capas) entram em `public/` e são chamadas com caminho começando por `/` (ex.: `/logo.png`).
- Depois de mudar, rode `npm run build` e confira as páginas com `npm run dev` antes de propor o push.

## Como publicar uma história nova

Cada história nova segue estes passos.

1. `git pull origin main`.
2. Liste as histórias existentes (`ls src/content/historias/` e os títulos) para não repetir assunto. Alterne as categorias: não repita a categoria da história mais recente.
3. Escolha um assunto que caiba numa **pergunta curiosa** e que tenha fontes confiáveis: um episódio real, com começo, meio e fim, que a maioria das pessoas não conhece direito. Bons exemplos: cidades e projetos esquecidos, desastres improváveis, descobertas científicas por acaso, expedições ao limite, fenômenos naturais, invenções e erros que mudaram algo. Dê preferência a histórias do Brasil e da América Latina a cada três histórias, mais ou menos.
4. Pesquise e confirme cada fato (datas, números, nomes, lugares) em pelo menos duas fontes confiáveis: museus, arquivos, universidades, órgãos públicos, enciclopédias e jornais de referência. Se um número não estiver confirmado, retire-o ou use "cerca de".
5. Escolha a foto (seção "Fotos").
6. Escreva a história (seções abaixo) e salve em `src/content/historias/<slug>.md`. O slug tem 2 a 5 palavras, sem acento, separadas por hífen (ex.: `onda-melaco-boston`), e vira o endereço `/<slug>/`.
7. Antes de enviar, rode `npm ci` se necessário, `npm run build` e `node scripts/verificar-seo.mjs`. Use uma branch editorial/AAAA-MM-DD-slug e um PR com apenas essa publicação. Se o ambiente só tiver o conector, use o teste “Validar edição” na branch e aguarde aprovação dos testes do SHA exato antes de integrar. Falha, ausência de validação ou conflito: não publicar.
8. Reconfira a main e evite duas publicações na mesma data de São Paulo. Após os testes, integre somente o PR cuja edição esteja autorizada. Confira o domínio, a página e o RSS após o deploy. Nunca publique o roteiro de gravação, nem mesmo em branch ou PR.
9. Nas edições agendadas, mantenha o destaque existente. Use `destaque: false`, `rascunho: false`, a data local da edição e 2 ou mais fontes independentes com HTTPS. A grade, a pesquisa, a categoria, o RSS e o mapa se atualizam no build. Não use a data do commit como data de um fato histórico.

**Nunca invente fato, número, data, nome ou citação.** Exemplos e cenas imaginadas só se ficarem claramente marcados como tal ("Imagine...").

## Formato do arquivo

```markdown
---
titulo: "Pergunta ou frase curiosa (até 90 caracteres)"
linhaFina: "Uma ou duas frases que dão vontade de ler e dizem do que se trata (até 200 caracteres)."
categoria: historia        # historia | ciencia | expedicoes
data: 2026-12-28           # data de hoje (AAAA-MM-DD)
destaque: false            # true só se for para a capa do site; deixe só uma história com true
foto:
  arquivo: "Nome_exato_do_arquivo.jpg"   # nome do arquivo no Wikimedia Commons, sem "File:"
  descricao: "O que aparece na foto, de forma objetiva"
  credito: "Autor ou instituição, como aparece no Commons"
  licenca: "Domínio público"              # ou "CC BY 4.0", "CC BY-SA 3.0" etc.
  licencaUrl: "https://creativecommons.org/licenses/by/4.0/"   # só para licenças CC
fontes:
  - nome: "Instituição ou site: título da página"
    url: "https://..."
rascunho: false
---

Texto da história em Markdown.
```

## Como escrever

- **Título**: de preferência uma pergunta que desperta curiosidade ("Uma cidade da Ford no meio da Amazônia?", "O navio afundou no gelo. Como os 28 voltaram vivos?"). Sem sensacionalismo nem caixa alta.
- **Abertura**: comece numa cena ou num fato concreto, nunca com "Você sabia que...". O primeiro parágrafo precisa prender e situar: onde, quando, quem.
- **Corpo**: 350 a 600 palavras, com 2 ou 3 subtítulos `##` em forma de pergunta, que seguem o raciocínio do leitor ("O que deu errado?", "Como eles saíram de lá?", "O que sobrou?").
- **Linguagem**: frases curtas, palavras do dia a dia, termo técnico explicado na primeira vez. Comparações com coisas brasileiras ajudam ("é como se uma explosão em Manaus fosse ouvida em Porto Alegre").
- **Fecho**: termine com o que sobrou, o que mudou ou por que a história importa hoje. Sem moral da história forçada.
- **Fontes**: liste no campo `fontes` as páginas realmente consultadas (mínimo 2 independentes, idealmente uma primária). Elas aparecem no fim da página em "Para saber mais".
- **Originalidade**: texto 100% próprio. Nunca copie nem reescreva frase a frase outro site. No máximo uma citação literal curta (menos de 15 palavras), entre aspas e atribuída.
- Não use título `#` no corpo: o título vem do frontmatter.
- Temas sensíveis (guerras, tragédias) com respeito: foco nos fatos e nas pessoas, sem detalhes mórbidos.

## Fotos

Prefira uma capa original com direitos conferidos. As fotos locais são WebP em `src/assets/capas/<slug>.webp` com crédito e licença na matéria. As ilustrações de cartão em `src/assets/arte/<slug>.webp` não são fotos documentais. Não reutilize capas de assuntos diferentes. Se não houver arquivo local, só use uma foto com autorização, endereço e exibição conferidos. Sem imagem licenciada, omita o bloco foto: o cartão usa tipografia e a matéria não mostra uma figura vazia.

A foto vem do **Wikimedia Commons**, de preferência em **domínio público** (fotos antigas, NASA, governos) ou com licença Creative Commons (CC BY, CC BY-SA). O site mostra a foto pelo endereço `https://commons.wikimedia.org/wiki/Special:FilePath/<arquivo>`, a partir do campo `arquivo`.

- O nome do arquivo precisa ser **exato**, copiado da página do arquivo no Commons (encontre com WebSearch, por exemplo "commons wikimedia File <assunto>"). Nunca adivinhe o nome: se não tiver certeza, deixe a história sem `foto` (o site mostra uma capa gráfica da categoria).
- Confira a licença na página do arquivo. Não use fotos marcadas como "fair use", com direitos reservados, de agências (Getty, AP, Reuters) ou de veículos de imprensa.
- `credito` e `licenca` exatamente como no Commons.

## Cuidados

- Ao publicar só uma história, crie apenas o arquivo dela em `src/content/historias/`; não mexa no visual nem na configuração ao mesmo tempo.
- `src/config.js` e `wrangler.jsonc`: só altere com pedido do João.
- Nunca coloque senhas, chaves ou tokens em arquivos deste repositório (ele é público).
