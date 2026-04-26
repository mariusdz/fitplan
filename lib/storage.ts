import { ProgressStore, DayProgress, ChecklistKey } from '@/types/plan';

const PROGRESS_KEY = 'fitness-progress-v1';

export function getProgress(): ProgressStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveDayProgress(date: string, progress: DayProgress): void {
  if (typeof window === 'undefined') return;
  const store = getProgress();
  store[date] = progress;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
}

export function getDayProgress(date: string): DayProgress | null {
  if (typeof window === 'undefined') return null;
  const store = getProgress();
  return store[date] || null;
}

export function toggleCheck(date: string, dayIndex: number, key: ChecklistKey): DayProgress {
  const store = getProgress();
  const existing = store[date];
  const checks: Record<ChecklistKey, boolean> = existing
    ? { ...existing.checks }
    : { walk: false, workout: false, meals: false, water: false };
  checks[key] = !checks[key];
  const updated: DayProgress = { date, dayIndex, checks };
  store[date] = updated;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
  return updated;
}

export function getWeeklyStats(): { completed: number; total: number; percentage: number } {
  const store = getProgress();
  const entries = Object.values(store);
  const total = entries.length * 4;
  const completed = entries.reduce((sum, entry) => {
    return sum + Object.values(entry.checks).filter(Boolean).length;
  }, 0);
  return {
    completed,
    total: Math.max(total, 1),
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function getCurrentWeekDates(): string[] {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Monday of current week
  const monday = new Date(now.setDate(diff));
  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

export function getWeekProgress(): { date: string; completed: number; total: number }[] {
  const dates = getCurrentWeekDates();
  const store = getProgress();
  return dates.map((date) => {
    const entry = store[date];
    const completed = entry ? Object.values(entry.checks).filter(Boolean).length : 0;
    return { date, completed, total: 4 };
  });
}
