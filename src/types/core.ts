export type AppTheme = 'light' | 'dark' | 'neon';

export type SchoolLevel = 'normal' | 'nemoneh' | 'tizhooshan';

export type ExplanationTone = 'simple' | 'exam' | 'conceptual';

export type AmbientSoundType = 'none' | 'rain' | 'alphaWaves';

export interface MathStepItem {
  id: string;
  latex: string;
  explanation: string;
  highlightTag?: string;
  colorCode?: 'emerald' | 'amber' | 'rose' | 'indigo' | 'cyan';
}

export interface MistakeItem {
  id: string;
  questionId: string;
  subTopic: 'integer_powers' | 'scientific_notation' | 'nth_roots' | 'radical_ops' | 'rationalizing';
  questionTitle: string;
  questionLatex: string;
  userWrongAnswer: string;
  correctAnswerLatex: string;
  explanation: string;
  timestamp: number;
  resolved: boolean;
}

export interface LeitnerCardState {
  cardId: string;
  boxNumber: 1 | 2 | 3 | 4 | 5;
  nextReviewTime: number;
  lastReviewedTime: number;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface SubTopicMastery {
  integer_powers: number;
  scientific_notation: number;
  nth_roots: number;
  radical_ops: number;
  rationalizing: number;
}
