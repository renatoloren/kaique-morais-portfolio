/**
 * ============================================================
 *  CONTEÚDO DO SITE — edite tudo aqui.
 * ============================================================
 *  Textos, links, e-mail, WhatsApp, YouTube e caminhos de mídia.
 *  Os arquivos de vídeo/imagem ficam em /public/media.
 *  Um caminho "/media/hero.mp4" aponta para /public/media/hero.mp4.
 *
 *  Itens marcados com [ ] são placeholders: troque pelo real.
 * ============================================================
 */

export type Service = {
  /** Nome grande que aparece no carrossel */
  name: string;
  /** Frase curta sobre o tipo de entrega */
  description: string;
  /** Vídeo de fundo do item (mp4, sem áudio). Deixe "" para usar só a cor. */
  video: string;
  /** Imagem mostrada enquanto o vídeo carrega (jpg/webp). Pode ficar "". */
  poster: string;
  /** Cor de fundo usada quando não há vídeo */
  tint: string;
};

export type Step = {
  title: string;
  description: string;
};

/** Trecho de texto. highlight: true deixa o trecho em itálico na cor de destaque. */
export type RichPart = { text: string; highlight?: boolean };

export const site = {
  // ---------- Geral ----------
  name: "Kaique Morais",
  /** Cor de destaque (itálicos, botões, painel do processo, cartão de contato) */
  accent: "#FF4D2E",

  // ---------- SEO / compartilhamento ----------
  seo: {
    title: "Kaique Morais — Videomaker",
    description:
      "Filmes institucionais, eventos, publicidade e conteúdo para redes — do roteiro ao corte final.",
    /** Domínio final do site (usado nos links de compartilhamento) */
    url: "https://[seu-dominio].com.br",
    /** Imagem de compartilhamento 1200×630 em /public/media */
    ogImage: "/media/og.jpg",
  },

  // ---------- Menu ----------
  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
  ],
  navCta: { label: "Contato", href: "#contato" },

  // ---------- Hero ----------
  hero: {
    titleLine1: "Kaique Morais",
    titleLine2: "histórias em movimento", // linha em itálico na cor de destaque
    description:
      "Videomaker em [SUA CIDADE]. Filmes institucionais, eventos e campanhas — do roteiro ao corte final.",
    /** Showreel de fundo em loop, sem áudio. Ideal: 10–15s, 1920×1080, H.264, até ~8 MB */
    video: "/media/hero-video-test.mp4",
    /** Primeiro frame do showreel (aparece antes do vídeo carregar) */
    poster: "/media/hero-poster.jpg",
  },

  // ---------- Demoreel (abre ao clicar no vídeo do hero) ----------
  demoreel: {
    /** Link do YouTube (aceita youtube.com/watch?v=…, youtu.be/…, /shorts/…, /embed/…) */
    youtube: "https://www.youtube.com/watch?v=[ID-DO-VIDEO]",
    /** Texto do cursor circular (desktop) */
    cursorLabel: "Demoreel",
    /** Botão que aparece no celular */
    mobileLabel: "Assistir demoreel",
    /** Rótulo acessível do hero clicável */
    ariaLabel: "Assistir ao demoreel",
    closeLabel: "Fechar",
    modalTitle: "Demoreel",
  },

  // ---------- Sobre ----------
  about: {
    text: [
      { text: "Kaique Morais é videomaker e transforma marcas, eventos e pessoas em " },
      { text: "histórias que se movem.", highlight: true },
      { text: " Do roteiro ao corte final, cada projeto é pensado " },
      { text: "quadro a quadro", highlight: true },
      { text: " — para que a imagem diga o que as palavras não alcançam." },
    ] as RichPart[],
  },

  // ---------- Serviços ----------
  services: {
    title: "O que eu",
    titleHighlight: "filmo.",
    description: "Cada formato pede um ritmo diferente. Role para passar por eles.",
    items: [
      {
        name: "Institucional",
        description: "Filmes que apresentam a empresa, a cultura e as pessoas por trás da marca.",
        video: "/media/servicos/institucional.mp4",
        poster: "/media/servicos/institucional.jpg",
        tint: "#4A3A2A",
      },
      {
        name: "Eventos",
        description: "Aftermovie e cortes curtos que levam quem não estava lá para dentro do evento.",
        video: "/media/servicos/eventos.mp4",
        poster: "/media/servicos/eventos.jpg",
        tint: "#5A2418",
      },
      {
        name: "Publicidade",
        description: "Peças para campanhas e anúncios, pensadas para prender a atenção nos primeiros segundos.",
        video: "/media/servicos/publicidade.mp4",
        poster: "/media/servicos/publicidade.jpg",
        tint: "#23384A",
      },
      {
        name: "Redes sociais",
        description: "Vídeos verticais e recorrentes, no ritmo e no formato de cada plataforma.",
        video: "/media/servicos/redes-sociais.mp4",
        poster: "/media/servicos/redes-sociais.jpg",
        tint: "#2E3A26",
      },
      {
        name: "Videoclipes",
        description: "Direção e edição que traduzem o som de um artista em imagem.",
        video: "/media/servicos/videoclipes.mp4",
        poster: "/media/servicos/videoclipes.jpg",
        tint: "#3E2A44",
      },
    ] as Service[],
  },

  // ---------- Processo ----------
  process: {
    title: "Cada vídeo é um filme.",
    titleHighlight: "Antes do REC, existe um plano.",
    /** Texto do painel colorido que abre a seção */
    wipeLine1: "Do roteiro",
    wipeLine2: "ao corte.", // itálico
    steps: [
      { title: "Briefing", description: "Entendo o objetivo, o público e onde o vídeo vai viver." },
      { title: "Roteiro", description: "Estrutura, ritmo e mensagem definidos antes de ligar a câmera." },
      { title: "Pré-produção", description: "Locação, equipe, cronograma e lista de planos fechados." },
      { title: "Captação", description: "Gravação com direção de cena, luz e som cuidados." },
      { title: "Edição & entrega", description: "Montagem, cor, trilha e os formatos certos para cada canal." },
    ] as Step[],
  },

  // ---------- Contato ----------
  contact: {
    title: "Tem uma história?",
    titleHighlight: "Vamos gravar.",
    description:
      "Filmes institucionais, eventos, campanhas e conteúdo. Me conta a ideia e eu te respondo com um plano.",
    /** E-mail copiado pelo botão do cartão */
    email: "[seu-email@dominio.com]",
    copyLabel: "Copiar e-mail",
    copiedLabel: "E-mail copiado",
    copiedStatus: "Copiado para a área de transferência",
    /** Links rápidos do cartão */
    links: [
      /** WhatsApp: https://wa.me/55 + DDD + número, só dígitos. Ex.: https://wa.me/5511999998888 */
      { label: "WhatsApp", href: "https://wa.me/55[DDD][NUMERO]" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/[seu-perfil]" },
    ],
  },

  // ---------- Rodapé ----------
  footer: {
    note: "Feito quadro a quadro",
    backToTop: "Voltar ao início",
  },
};

export type Site = typeof site;
