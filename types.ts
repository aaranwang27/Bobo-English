export enum Difficulty {
  Foundation = 'Foundation', // CET-4 Bridge
  B2 = 'B2',                 // Target Level
  Advanced = 'Advanced'
}

export enum Tab {
  Dashboard = 'dashboard',
  Vocab = 'vocab',
  Sentences = 'sentences',
  Scenarios = 'scenarios',
  Profile = 'profile'
}

export interface Word {
  id: string;
  term: string;
  phonetic: string;
  meaning: string;
  level: Difficulty;
  tags: string[]; // e.g., "Business", "Academic"
  collocations: string[];
  exampleB2: string;
  exampleBasic: string;
  mastered?: boolean;
}

export interface SentencePattern {
  id: string;
  pattern: string; // e.g., "It is undeniable that..."
  function: string; // e.g., "Opinion", "Contrast"
  explanation: string;
  example: string;
  tags: string[];
}

export interface Scenario {
  id: string;
  title: string;
  category: 'Daily' | 'Business' | 'Academic';
  description: string;
  initialPrompt: string;
  role: string; // AI's role
  difficulty: number; // 1-5
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  correction?: string; // AI suggestion
}

export interface UserProgress {
  wordsLearned: number;
  sentencesMastered: number;
  scenariosCompleted: number;
  streakDays: number;
}