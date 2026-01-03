
import { ReportData } from "../types/report";

export const mockReportData: ReportData = {
  id: "rep_mock_123456789",
  kpis: {
    videosAnalyzed: 12,
    avgViews: 56350,
    avgEngagement: 7.3,
    status: "above",
  },
  videos: [
    {
      url: "instagram.com/reel/C2...",
      views: 125000,
      likes: 12400,
      comments: 450,
      shares: 1200,
      saves: 3000,
      durationSeconds: 15,
      engagement: 10.5,
      viral: true,
      tema: "Dicas Rápidas",
      formatoVisual: "Narração + Legenda",
      hookAI: "3 erros que você comete",
      ctaAI: "Salve para não esquecer",
      insight: "Alta retenção nos primeiros 3s"
    },
    {
      url: "instagram.com/reel/C1...",
      views: 45000,
      likes: 3200,
      comments: 120,
      shares: 300,
      saves: 800,
      durationSeconds: 22,
      engagement: 7.1,
      viral: false,
      tema: "Tutorial",
      formatoVisual: "Vlog",
      hookAI: "Como fazer X em Y passos",
      ctaAI: "Comente eu quero",
      insight: "Engajamento consistente"
    },
    {
      url: "instagram.com/reel/C0...",
      views: 12000,
      likes: 800,
      comments: 40,
      shares: 50,
      saves: 100,
      durationSeconds: 45,
      engagement: 6.5,
      viral: false,
      tema: "História",
      formatoVisual: "Talking Head",
      hookAI: "Eu não acreditei quando...",
      ctaAI: "Veja até o final",
      insight: "Queda de retenção após 30s"
    },
    {
      url: "instagram.com/reel/B9...",
      views: 8500,
      likes: 400,
      comments: 20,
      shares: 10,
      saves: 30,
      durationSeconds: 58,
      engagement: 4.8,
      viral: false,
      tema: "Vlog Diário",
      formatoVisual: "Vlog sem legenda",
      hookAI: "Meu dia em 1 minuto",
      ctaAI: "",
      insight: "Sem hook claro"
    },
    {
      url: "instagram.com/reel/B8...",
      views: 92000,
      likes: 8900,
      comments: 380,
      shares: 950,
      saves: 2100,
      durationSeconds: 12,
      engagement: 9.8,
      viral: true,
      tema: "Curiosidade",
      formatoVisual: "Meme",
      hookAI: "Você sabia disso?",
      ctaAI: "Compartilhe",
      insight: "Viralizou por compartilhamento"
    },
  ],
  patterns: {
    hooks: [
      "Início com movimento rápido nos primeiros 3s",
      "Perguntas diretas ao público",
      "Promessa de resultado imediato",
      "Uso de números (listas)",
      "Afirmações polêmicas ou contra-intuitivas"
    ],
    ctas: [
      "Salve para consultar depois",
      "Comente sua opinião",
      "Compartilhe com um amigo"
    ],
    formatos: [
      "Narração com B-roll",
      "Legendas dinâmicas centralizadas",
      "Cortes rápidos (jump cuts)"
    ],
    temas: [
      "Erros comuns",
      "Dicas práticas",
      "Bastidores"
    ]
  },
  hooks: {
    topHooks: [
      { text: "3 erros que você está cometendo", type: "Erro" },
      { text: "O segredo que ninguém te conta", type: "Curiosidade" },
      { text: "Pare de fazer isso agora", type: "Alerta" },
      { text: "Como eu consegui [Resultado]", type: "Estudo de Caso" }
    ],
  },
  comparative: {
    durations: [
      { label: "0-10s", viral: 15, nonViral: 40 },
      { label: "11-19s", viral: 60, nonViral: 20 },
      { label: "20-30s", viral: 20, nonViral: 25 },
      { label: "31-40s", viral: 5, nonViral: 10 },
      { label: "41s+", viral: 0, nonViral: 5 },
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
