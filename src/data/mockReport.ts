import { ReportData } from "../types/report";

export const mockReportData: ReportData = {
  kpis: {
    videosAnalyzed: 12,
    medianViews: 38451,
    avgEngagement: 7.3,
    status: "above",
  },
  videos: [
    {
      date: "12/02/2025",
      url: "instagram.com/reel/C2...",
      views: 125000,
      likes: 12400,
      engagement: 10.5,
      viral: true,
    },
    {
      date: "10/02/2025",
      url: "instagram.com/reel/C1...",
      views: 45000,
      likes: 3200,
      engagement: 7.1,
      viral: true,
    },
    {
      date: "08/02/2025",
      url: "instagram.com/reel/C0...",
      views: 12000,
      likes: 800,
      engagement: 6.5,
      viral: false,
    },
    {
      date: "05/02/2025",
      url: "instagram.com/reel/B9...",
      views: 8500,
      likes: 400,
      engagement: 4.8,
      viral: false,
    },
    {
      date: "01/02/2025",
      url: "instagram.com/reel/B8...",
      views: 92000,
      likes: 8900,
      engagement: 9.8,
      viral: true,
    },
  ],
  patterns: {
    working: [
      "Início com movimento rápido nos primeiros 3s",
      "Legendas grandes (fonte amarela/branca) centralizadas",
      "Cortes a cada 2-3 segundos mantendo ritmo",
      "Uso de áudio em alta (Trending Audio)",
    ],
    hurting: [
      "Introduções longas (+5s) sem gancho claro",
      "Baixa iluminação em vídeos falados (vlog)",
      "Texto cobrindo a margem segura inferior",
      "CTA muito complexo no final",
    ],
  },
  hooks: {
    idealDurationSeconds: 18,
    items: [
      { text: "Você sabia que...", count: 4 },
      { text: "5 dicas rápidas para...", count: 3 },
      { text: "O segredo que ninguém te conta", count: 2 },
      { text: "Pare de fazer isso agora", count: 2 },
    ],
  },
  plan7days: [
    {
      day: 1,
      title: "Dicas Rápidas",
      hook: "3 erros que você está cometendo ao...",
      cta: "Salve para não esquecer",
      structure: [
        "0-3s: Hook visual + título",
        "3-15s: Mostre os 3 erros rápidos",
        "15-20s: Solução simples + CTA",
      ],
    },
    {
      day: 2,
      title: "Segredo Revelado",
      hook: "O que ninguém te conta sobre [Tópico]",
      cta: "Compartilhe com um amigo",
      structure: [
        "0-5s: Afirmação polêmica",
        "5-25s: Explicação lógica/prova social",
        "25-30s: Conclusão + CTA",
      ],
    },
    {
      day: 3,
      title: "Por Trás das Cenas",
      hook: "Vem ver como eu faço [Processo]",
      cta: "Comenta 'EU QUERO' para parte 2",
      structure: [
        "0-3s: Resultado final (spoiler)",
        "3-20s: Timelapse do processo",
        "20-25s: Resultado final novamente + CTA",
      ],
    },
    {
      day: 4,
      title: "Mito vs Verdade",
      hook: "Pare de acreditar nisso...",
      cta: "Você sabia dessa?",
      structure: [
        "0-5s: Mostra o mito comum",
        "5-15s: Explica a verdade",
        "15-20s: Pergunta de engajamento",
      ],
    },
    {
      day: 5,
      title: "Tutorial Passo a Passo",
      hook: "Aprenda a [Benefício] em 30s",
      cta: "Salve para tentar depois",
      structure: [
        "0-3s: Promessa do resultado",
        "3-25s: Passo 1, 2 e 3",
        "25-30s: Resultado final",
      ],
    },
    {
      day: 6,
      title: "História Pessoal",
      hook: "Eu quase desisti quando...",
      cta: "Já passou por isso?",
      structure: [
        "0-5s: Momento de tensão",
        "5-35s: A virada de chave",
        "35-45s: Lição aprendida",
      ],
    },
    {
      day: 7,
      title: "Análise/Reação",
      hook: "Isso vai mudar sua visão sobre...",
      cta: "Qual sua opinião?",
      structure: [
        "0-5s: Contexto da notícia/fato",
        "5-20s: Sua opinião/análise",
        "20-30s: Convite ao debate",
      ],
    },
  ],
  comparative: {
    durations: [
      { label: "0-10s", viral: 15, nonViral: 40 },
      { label: "11-19s", viral: 60, nonViral: 20 },
      { label: "20-30s", viral: 20, nonViral: 25 },
      { label: "31-40s", viral: 5, nonViral: 10 },
      { label: "41s+", viral: 0, nonViral: 5 },
    ],
    hookStats: [
      { type: "Número no hook", liftPercent: 45 },
      { type: "Pergunta direta", liftPercent: 30 },
      { type: "Afirmação forte", liftPercent: 25 },
    ],
    commonWords: [
      { word: "você", impactPercent: 88 },
      { word: "erro", impactPercent: 76 },
      { word: "vale a pena", impactPercent: 65 },
      { word: "Disney / parque", impactPercent: 60 },
      { word: "preço / dólares", impactPercent: 55 },
    ],
    topics: [
      { label: "Disney", percent: 40 },
      { label: "Compras", percent: 25 },
      { label: "Erro / aviso", percent: 20 },
      { label: "Restaurantes", percent: 10 },
      { label: "Outros", percent: 5 },
    ],
  },
  tldr: [
    "57% dos virais têm entre 16–30s",
    "Hooks com número e pergunta têm os maiores lifts",
    "'Comenta' é o CTA mais associado a virais",
    "Temas Disney + Erro + Compras dominam",
    "Vídeos virais usam narração + texto; não-virais usam vlog cru",
  ],
};
