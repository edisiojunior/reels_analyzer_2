
export type VideoItem = {
  url: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  durationSeconds: number;
  engagement: number;
  viral: boolean; // New property
  tema?: string;
  formatoVisual?: string;
  hookAI?: string;
  ctaAI?: string;
  insight?: string;
};

export type KPIStatus = "above" | "average" | "below";

export type ReportData = {
  id: string; // Unique Hash for sharing
  kpis: {
    videosAnalyzed: number;
    avgViews: number;
    avgEngagement: number;
    status: KPIStatus;
  };
  videos: VideoItem[];
  patterns: {
    hooks: string[];
    ctas: string[];
    formatos: string[];
    temas: string[];
  };
  // Derived data for UI sections
  hooks: {
    topHooks: { text: string; type: string }[];
  };
  comparative: {
    durations: {
      label: string;
      viral: number;
      nonViral: number;
    }[];
    topics: {
      label: string;
      percent: number;
    }[];
  };
  tldr: string[];
};
