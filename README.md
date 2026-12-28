# Omniteca

O mundo inteiro cabe aqui. Histórias curtas de história, ciência e expedições.

- Site: https://aomniteca.com.br
- Feito com [Astro](https://astro.build) e publicado no Cloudflare Workers a cada push na `main`.
- Histórias em `src/content/historias/` (Markdown). Instruções completas (estrutura, visual, regras de escrita e de fotos) em `AGENTS.md`.

## Rodar no computador

```bash
npm ci
npm run dev      # abre em http://localhost:4321
npm run build    # gera a pasta dist/
```

## Publicação no Cloudflare

No painel do Cloudflare: Workers & Pages → Create → Import a repository → `joaovitormsadv-hub/omniteca`.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Depois, em Settings → Domains & Routes, adicione `aomniteca.com.br` e `www.aomniteca.com.br`.
