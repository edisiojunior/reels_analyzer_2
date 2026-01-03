export interface FAQItem {
  question: string;
  answer: string;
}

export interface AnalysisRequest {
  username: string;
  includeAudio: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}