export type ThemeMode = "dark" | "light";
export type NavTab = "dashboard" | "goals" | "logs" | "analytics" | "settings";
export type ItemKind = "positive" | "vice";
export type LogStatus = "pending" | "done" | "not_done" | "used";

export interface Milestone {
  days: number;
  title: string;
}

export interface Item {
  id: string;
  name: string;
  kind: ItemKind;
  active: boolean;
  weight: number;
  penalty: number;
  trackProgress: boolean;
  trackDuration: boolean;
  trackCount: boolean;
  milestones: Milestone[];
}

export interface Subcategory {
  id: string;
  name: string;
  items: Item[];
}

export interface Category {
  id: string;
  name: string;
  color: string;
  subcategories: Subcategory[];
}

export interface DailyItemLog {
  itemId: string;
  status: LogStatus;
  progress?: number;
  durationMinutes?: number;
  count?: number;
  note?: string;
}

export interface DailyLog {
  date: string;
  itemLogs: Record<string, DailyItemLog>;
  completed: boolean;
  completedAt?: string;
  score: number;
}

export interface SessionLog {
  id: string;
  date: string;
  itemId: string;
  durationMinutes?: number;
  sets?: number;
  reps?: number;
  weightKg?: number;
  outputNote?: string;
}

export interface YearGoal {
  id: string;
  title: string;
  categoryId: string;
  progress: number;
  checklist: string[];
  checked: string[];
}

export interface ChallengeState {
  length: 90 | 21;
  startDate: string;
  allowEditsAfterComplete: boolean;
  activeItemIds: string[];
}

export interface AppState {
  schemaVersion: number;
  theme: ThemeMode;
  categories: Category[];
  challenge: ChallengeState;
  yearGoals: YearGoal[];
  dailyLogs: Record<string, DailyLog>;
  sessions: SessionLog[];
}

export interface ComputedStats {
  dayLabel: string;
  progressPercent: number;
  currentStreak: number;
  completionRate: number;
  dailyScore: number;
  weeklyScore: number;
  monthlyScore: number;
  stageTitle: string;
}
