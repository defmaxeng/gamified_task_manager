import { Domain, Task, Quest, HunterProfile } from './types';

const KEYS = {
  DOMAINS: 'system_domains',
  TASKS: 'system_tasks',
  QUESTS: 'system_quests',
  PROFILE: 'system_profile',
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Domains
export function getDomains(): Domain[] {
  return load<Domain[]>(KEYS.DOMAINS, []);
}

export function saveDomains(domains: Domain[]): void {
  save(KEYS.DOMAINS, domains);
}

// Tasks
export function getTasks(): Task[] {
  return load<Task[]>(KEYS.TASKS, []);
}

export function saveTasks(tasks: Task[]): void {
  save(KEYS.TASKS, tasks);
}

// Quests
export function getQuests(): Quest[] {
  return load<Quest[]>(KEYS.QUESTS, []);
}

export function saveQuests(quests: Quest[]): void {
  save(KEYS.QUESTS, quests);
}

// Profile
const DEFAULT_PROFILE: HunterProfile = {
  totalXP: 0,
  streak: 0,
  lastActiveDate: '',
  onboardingDone: false,
};

export function getProfile(): HunterProfile {
  return load<HunterProfile>(KEYS.PROFILE, DEFAULT_PROFILE);
}

export function saveProfile(profile: HunterProfile): void {
  save(KEYS.PROFILE, profile);
}

// Update streak based on current date
export function updateStreak(profile: HunterProfile): HunterProfile {
  const today = new Date().toISOString().split('T')[0];
  if (!profile.lastActiveDate) {
    return { ...profile, streak: 1, lastActiveDate: today };
  }
  const last = new Date(profile.lastActiveDate);
  const now = new Date(today);
  const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) {
    return profile; // already active today
  } else if (diffDays === 1) {
    return { ...profile, streak: profile.streak + 1, lastActiveDate: today };
  } else {
    return { ...profile, streak: 1, lastActiveDate: today };
  }
}
