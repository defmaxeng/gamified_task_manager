export interface Domain {
  id: string;
  name: string;
  emoji: string;
  xp: number;
  createdAt: string;
}

export interface Task {
  id: string;
  domainId: string;
  name: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  xpOverride?: number;
  lastCompleted?: string; // ISO date string
}

export interface Quest {
  id: string;
  domainId: string;
  name: string;
  xp: number;
  repeatable: boolean;
  completedAt?: string[];
}

export interface HunterProfile {
  totalXP: number;
  streak: number;
  lastActiveDate: string;
  onboardingDone: boolean;
}
