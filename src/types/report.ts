export type VideoItem = {
  date: string;
  url: string;
  views: number;
  likes: number;
  engagement: number;
  viral: boolean;
};

export type KPIStatus = "above" | "average" | "below";

export type ReportData = {
  kpis: {
    videosAnalyzed: number;
    medianViews: number;
    avgEngagement: number;
    status: KPIStatus;
  };
  videos: VideoItem[];
  patterns: {
    working: string[];
    hurting: string[];
  };
  hooks: {
    idealDurationSeconds: number;
    items: { text: string; count: number }[];
  };
  plan7days: {
    day: number;
    title: string;
    hook: string;
    cta: string;
    structure: string[];
  }[];
  comparative: {
    durations: {
      label: string;
      viral: number;
      nonViral: number;
    }[];
    hookStats: {
      type: string;
      liftPercent: number;
    }[];
    commonWords: {
      word: string;
      impactPercent: number;
    }[];
    topics: {
      label: string;
      percent: number;
    }[];
  };
  tldr: string[];
};
