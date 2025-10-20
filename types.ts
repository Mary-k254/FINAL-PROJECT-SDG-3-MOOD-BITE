export enum Page {
  Dashboard = 'DASHBOARD',
  MoodJournal = 'MOOD_JOURNAL',
  FoodLog = 'FOOD_LOG',
  AiAnalysis = 'AI_ANALYSIS'
}

export interface Mood {
  id: string;
  date: string;
  score: number;
  tags: string[];
}

export interface Journal {
  id: string;
  date: string;
  text: string;
  sentiment_score: number;
  sentiment_label: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
}

export interface FoodLog {
  id: string;
  date: string;
  food_name: string;
  category: string;
}
