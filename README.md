# Portfólio — Kaique Morais

Site one-page em **Next.js 16 + GSAP** (ScrollTrigger + SplitText), pronto para publicar na **Vercel**.

## Onde editar

| O quê | Onde |
| --- | --- |
| **Todos os textos, links, e-mail, WhatsApp, LinkedIn, link do demoreel (YouTube), cor de destaque, SEO** | `src/content/site.ts` |
| **Vídeos e imagens** | `public/media/` (os caminhos ficam em `site.ts`) |
| Cores, fontes, tamanhos | `src/app/globals.css` (bloco `:root` no topo) |
| Animações de scroll | `src/components/Motion.tsx` |

Na maioria das trocas você só mexe em **`site.ts`** e na pasta **`public/media/`**.
Os campos com `[ ]` (cidade, e-mail, WhatsApp, LinkedIn, link do YouTube, domínio) são placeholders.

- **Demoreel:** cole o link do vídeo em `demoreel.youtube` (aceita `youtube.com/watch?v=…`, `youtu.be/…` e `/shorts/…`). Ao clicar no vídeo do hero, abre um modal com o YouTube já tocando.
- **WhatsApp:** use `https://wa.me/55` + DDD + número, só dígitos (ex.: `https://wa.me/5511999998888`).
- **Frases em destaque:** no texto do Sobre, `highlight: true` deixa o trecho em itálico na cor de destaque.

## Mídias esperadas

Coloque os arquivos em `public/media/` com estes nomes (ou mude os caminhos em `site.ts`):

```
public/media/
├── hero.mp4                  ← showreel em loop, sem áudio (10–15s, 1920×1080, H.264, até ~8 MB)
├── hero-poster.jpg           ← primeiro frame do showreel
├── og.jpg                    ← imagem de compartilhamento (1200×630)
└── servicos/
    ├── institucional.mp4  + institucional.jpg
    ├── eventos.mp4        + eventos.jpg
    ├── publicidade.mp4    + publicidade.jpg
    ├── redes-sociais.mp4  + redes-sociais.jpg
    └── videoclipes.mp4    + videoclipes.jpg
```

- Sem o vídeo, o site mostra um fundo animado em degradê (hero) ou a cor `tint` do serviço.
- Para não usar vídeo em um serviço, deixe `video: ""` no item.
- Dica para comprimir: `ffmpeg -i entrada.mov -an -vcodec libx264 -crf 26 -preset veryfast -vf "scale=1920:-2" -movflags +faststart hero.mp4`

## Adicionar / remover itens

- **Serviços:** adicione ou remova objetos em `site.services.items`. O contador (`02 / 05`) se ajusta sozinho.
- **Passos do processo:** edite `site.process.steps`. A numeração é automática.
- **Texto do Sobre:** `site.about.text` é uma lista de trechos; `highlight: true` deixa o trecho em itálico na cor de destaque.
- **Links do cartão de contato:** edite `site.contact.links` (rótulo + link).

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com → **Add New → Project** → importe o repositório.
3. A Vercel detecta Next.js sozinha. Clique em **Deploy**.
4. Depois de ligar seu domínio, atualize `site.seo.url` em `site.ts`.

## Como as animações funcionam

- **Hero:** título sobe em duas linhas; ao rolar, o Sobre cobre o vídeo, que escurece e aproxima. No desktop, o cursor vira um círculo "liquid glass" de play (refração no Chrome/Edge, vidro fosco no Safari/Firefox); no celular aparece o botão "Assistir demoreel". O clique abre o demoreel no YouTube.
- **Sobre:** as palavras "acendem" em onda conforme a rolagem (SplitText).
- **Serviços:** o título surge ao entrar na tela e vai para o fundo (diminui e desfoca) quando a tela dos serviços entra pela direita; os nomes passam no centro e o vídeo de fundo troca. Só o vídeo ativo toca.
- **Processo → Contato:** painel colorido se abre, passos acendem no eixo, o processo sai e um quadrado sai da ponta do eixo, desce e cresce até virar o cartão de contato (no celular, o eixo fica na lateral esquerda).
- Com **"reduzir movimento"** ativado no sistema (ou sem JavaScript), tudo aparece direto, sem animação.
- Microinterações (botões, hover) ficam em CSS; scroll fica com GSAP.

Fonte: **Geist** (pacote `@fontsource/geist`), servida junto com o site. Para trocar, instale outro pacote `@fontsource/...`, ajuste os imports em `src/app/layout.tsx` e a variável `--font` em `globals.css`.
