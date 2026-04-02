export const RANKS = [
  { name: 'E', min: 0, max: 999, color: '#94a3b8' },
  { name: 'D', min: 1000, max: 2999, color: '#22d3ee' },
  { name: 'C', min: 3000, max: 6999, color: '#34d399' },
  { name: 'B', min: 7000, max: 14999, color: '#a78bfa' },
  { name: 'A', min: 15000, max: 29999, color: '#f472b6' },
  { name: 'S', min: 30000, max: 59999, color: '#fbbf24' },
  { name: 'National Level Hunter', min: 60000, max: Infinity, color: '#ef4444' },
];

export function getRank(xp: number) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].min) return RANKS[i];
  }
  return RANKS[0];
}

export function getXPForNextRank(xp: number): number | null {
  const currentRank = getRank(xp);
  if (currentRank.max === Infinity) return null;
  return currentRank.max + 1;
}

export function getXPProgress(xp: number): number {
  const currentRank = getRank(xp);
  if (currentRank.max === Infinity) return 1;
  const rangeSize = currentRank.max - currentRank.min + 1;
  const progress = xp - currentRank.min;
  return Math.min(progress / rangeSize, 1);
}

export function getTaskXP(frequency: string, override?: number): number {
  if (override !== undefined) return override;
  switch (frequency) {
    case 'daily': return 50;
    case 'weekly': return 150;
    case 'monthly': return 400;
    default: return 50;
  }
}

export function isTaskCompleted(lastCompleted: string | undefined, frequency: 'daily' | 'weekly' | 'monthly'): boolean {
  if (!lastCompleted) return false;
  const now = new Date();
  const last = new Date(lastCompleted);

  if (frequency === 'daily') {
    return (
      last.getFullYear() === now.getFullYear() &&
      last.getMonth() === now.getMonth() &&
      last.getDate() === now.getDate()
    );
  }

  if (frequency === 'weekly') {
    // Same ISO week
    const startOfWeek = (d: Date) => {
      const day = d.getDay() || 7;
      const result = new Date(d);
      if (day !== 1) result.setHours(-24 * (day - 1));
      result.setHours(0, 0, 0, 0);
      return result;
    };
    const nowWeek = startOfWeek(now);
    const lastWeek = startOfWeek(last);
    return nowWeek.getTime() === lastWeek.getTime();
  }

  if (frequency === 'monthly') {
    return last.getFullYear() === now.getFullYear() && last.getMonth() === now.getMonth();
  }

  return false;
}

export function isQuestCompleted(quest: { repeatable: boolean; completedAt?: string[] }): boolean {
  if (quest.repeatable) return false;
  return (quest.completedAt?.length ?? 0) > 0;
}
