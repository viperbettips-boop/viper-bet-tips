# VIPER BET TIPS

Landing page de afiliados multilíngue (pt, en, es, fr, de, ja, zh) em Next.js 14 + next-intl.

## Publicar na Vercel
1. Suba o CONTEÚDO desta pasta para um repositório no GitHub (package.json e a pasta app/ devem ficar na RAIZ do repositório).
2. Na Vercel: Add New Project > importe o repositório.
3. Framework Preset: Next.js. Deixe Root Directory e Output Directory em branco. Clique em Deploy.

## Rodar localmente
npm install
npm run dev   (abre em http://localhost:3000, redireciona para /pt)

## Onde editar
- Casas, países e abas: lib/bookmakers.ts
- Links de afiliado: lib/affiliate-links.ts  (formato: idDaCasa: 'https://seu-link')
- Textos por idioma: messages/*.json
- Aviso de jogo responsável por idioma: lib/compliance.ts
- Telegram: lib/social-links.ts
