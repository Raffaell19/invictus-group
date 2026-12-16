# Projeto Invictus — Missão de Iniciativa Humanitária

Landing page institucional do **Projeto Invictus** (*Conquistando o Impossível*), iniciativa humanitária de Parobé (RS) com atuação em toda a Região Sul do Brasil.

## Estrutura do Projeto

- `index.html` — Estrutura semântica, SEO e Open Graph
- `styles.css` — Tema dark cinematográfico com paleta verde neon Invictus e responsividade mobile-first
- `script.js` — Menu mobile, player de Reels integrado e envio direto para o WhatsApp oficial
- `vercel.json` — Headers de segurança institucional (CSP, HSTS, X-Frame-Options, Permissions-Policy, X-Content-Type-Options, Referrer-Policy)
- `assets/` — Logo oficial (`logo-invictus.png`), fotos das ações e vídeos Reels em `.mp4`
- `Inspiração/11.webp` — Arte principal da primeira seção

## Como publicar na Vercel via GitHub

1. Crie um repositório no GitHub e envie o conteúdo desta pasta `invictus-group`.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. Deixe o **Framework Preset** como `Other` e o **Root Directory** apontando para a raiz do repositório (ou `invictus-group` caso suba a pasta dentro de outro repo).
4. Clique em **Deploy**. Os headers de segurança em `vercel.json` serão aplicados automaticamente.
