export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  STUDY_TIMER = 'STUDY_TIMER',
  JOURNAL = 'JOURNAL',
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

export interface UserStats {
  level: number;
  currentXp: number;
  nextLevelXp: number;
  streakDays: number;
  totalStudyMinutes: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'awful';
  content: string;
  aiFeedback?: string;
}
