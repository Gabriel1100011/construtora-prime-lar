# Construtora Prime Lar — Website Institucional

Website institucional multi-páginas da **Construtora Prime Lar** (Belo Horizonte – MG), desenvolvido com **Next.js (App Router + exportação estática / SSG)**, **TypeScript** e **CSS Modules**, tendo o **Edifício Maria Alice** (*Bairro União*) como empreendimento principal em destaque.

## Rotas Principais

- `/` — Home institucional com o Edifício Maria Alice em destaque
- `/sobre` — A Construtora Prime Lar e seus pilares construtivos
- `/empreendimentos` — Portfólio com filtros interativos por status (*Em Obras*, *Lançamento*, *Pronto para Morar*)
- `/empreendimentos/edificio-maria-alice` — Página completa do empreendimento (planta interativa com zoom, estágio da obra, galeria filtrável com lightbox, mapa Google Maps + vista aérea do book e formulário contextual)
- `/contato` — Canais diretos e formulário híbrido (e-mail + WhatsApp)

## Como Rodar Localmente

```bash
npm install
npm run dev
```

## Publicação (GitHub Pages / Vercel / Netlify)

- **GitHub Pages (online):** `https://gabriel1100011.github.io/construtora-prime-lar/`
- **Build para GitHub Pages (com `basePath`):**
  ```bash
  npm run build:gh-pages
  ```
- **Build para domínio raiz (Vercel / Netlify):**
  ```bash
  npm run build
  ```

Os arquivos estáticos finais são gerados na pasta `out/` (já contendo `.nojekyll`).

## Como Adicionar Novos Empreendimentos ou Atualizar o Estágio da Obra

1. Adicione as imagens otimizadas em `public/images/empreendimentos/<slug>/`.
2. Edite `src/data/empreendimentos.ts`:
   - Para atualizar o progresso da obra do **Edifício Maria Alice**, edite o bloco `obra` (`percentualGeral` e `etapas`).
   - Para cadastrar novos projetos (entregues, em obras ou lançamentos), adicione um novo item ao array `EMPREENDIMENTOS`. As rotas dinâmicas e filtros são gerados automaticamente.

## Configurar Envio Automático por E-mail (Opcional)

Copie `.env.example` para `.env.local` e configure `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree ou Web3Forms) apontando para `construtoraprimelar@gmail.com`. Mesmo sem essa variável, o formulário valida todos os campos e oferece envio imediato pelo WhatsApp `(31) 98341-8566`.
