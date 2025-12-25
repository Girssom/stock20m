export type SentimentLevel = 'positive' | 'neutral' | 'negative';

export interface NewsItem {
  title: string;
  source: string;
  content?: string;
  url: string;
  published_at?: Date;
}

export interface ScoredNews extends NewsItem {
  score: number;
  level: SentimentLevel;
  tags: string[];
  created_at: Date;
}

export interface DatabaseNews extends ScoredNews {
  id: number;
}

export interface ScoreConfig {
  tier1Keywords: string[];
  tier2Keywords: string[];
  sourceWeights: Record<string, number>;
}
