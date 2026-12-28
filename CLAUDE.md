# Omniteca: instruções para o Claude

A Omniteca (https://aomniteca.com.br, lema "O mundo inteiro cabe aqui.") é um gabinete de curiosidades em forma de site: histórias curtas e verdadeiras de **história**, **ciência** e **expedições**, em português do Brasil, para o público em geral. O dono é o João, que não é programador: explique tudo em português simples.

O site é feito em Astro e publicado pelo Cloudflare Workers a cada push na branch `main` deste repositório (`joaovitormsadv-hub/omniteca`). As histórias são arquivos Markdown em `src/content/historias/`. O canal do YouTube é https://www.youtube.com/@Omnitec4.

## Tarefa de cada execução agendada: uma história nova

Cada execução publica **exatamente uma** história nova.

1. `git pull origin main`.
2. Liste as histórias existentes (`ls src/content/historias/` e os títulos) para não repetir assunto. Alterne as categorias: não repita a categoria da história mais recente.
3. Escolha um assunto que caiba numa **pergunta curiosa** e que tenha fontes confiáveis: um episódio real, com começo, meio e fim, que a maioria das pessoas não conhece direito. Bons exemplos: cidades e projetos esquecidos, desastres improváveis, descobertas científicas por acaso, expedições ao limite, fenômenos naturais, invenções e erros que mudaram algo. Dê preferência a histórias do Brasil e da América Latina a cada três histórias, mais ou menos.
4. Pesquise e confirme cada fato (datas, números, nomes, lugares) em pelo menos duas fontes confiáveis: museus, arquivos, universidades, órgãos públicos, enciclopédias e jornais de referência. Se um número não estiver confirmado, retire-o ou use "cerca de".
5. Escolha a foto (seção "Fotos").
6. Escreva a história (seções abaixo) e salve em `src/content/historias/<slug>.md`. O slug tem 2 a 5 palavras, sem acento, separadas por hífen (ex.: `onda-melaco-boston`), e vira o endereço `/<slug>/`.
7. Rode `npm ci` (se `node_modules` não existir) e `npm run build`. Se falhar, corrija; se não conseguir, não publique.
8. Commit com a mensagem `Nova história: <título>` e `git push origin main`.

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
- **Fontes**: liste no campo `fontes` as páginas realmente consultadas (mínimo 1, ideal 2 ou 3). Elas aparecem no fim da página em "Para saber mais".
- **Originalidade**: texto 100% próprio. Nunca copie nem reescreva frase a frase outro site. No máximo uma citação literal curta (menos de 15 palavras), entre aspas e atribuída.
- Não use título `#` no corpo: o título vem do frontmatter.
- Temas sensíveis (guerras, tragédias) com respeito: foco nos fatos e nas pessoas, sem detalhes mórbidos.

## Fotos

A foto vem do **Wikimedia Commons**, de preferência em **domínio público** (fotos antigas, NASA, governos) ou com licença Creative Commons (CC BY, CC BY-SA). O site mostra a foto pelo endereço `https://commons.wikimedia.org/wiki/Special:FilePath/<arquivo>`, a partir do campo `arquivo`.

- O nome do arquivo precisa ser **exato**, copiado da página do arquivo no Commons (encontre com WebSearch, por exemplo "commons wikimedia File <assunto>"). Nunca adivinhe o nome: se não tiver certeza, deixe a história sem `foto` (o site mostra uma capa gráfica da categoria).
- Confira a licença na página do arquivo. Não use fotos marcadas como "fair use", com direitos reservados, de agências (Getty, AP, Reuters) ou de veículos de imprensa.
- `credito` e `licenca` exatamente como no Commons.

## Arquivos do projeto

- `src/content/historias/`: as histórias. Durante a tarefa agendada, só crie um arquivo aqui.
- `src/config.js`: nome, endereço, YouTube e categorias. Não altere sem pedido do João.
- `src/layouts/`, `src/pages/`, `src/components/`, `src/styles/`: visual do site. Não altere durante a tarefa agendada.
- `src/content.config.ts`: formato obrigatório do frontmatter. O build falha se a história não seguir o formato.
- `wrangler.jsonc`: configuração do Cloudflare. Não altere.
