export type DayType =
  | 'light-strength'
  | 'active-recovery'
  | 'full-body'
  | 'rest'
  | 'strength-posture'
  | 'longer-activity';

export interface WorkoutExercise {
  name: string;
  sets: number;
  repsOrTime: string;
  rest: string;
  kneeSafetyNote?: string;
}

export interface Meal {
  name: string;
  description: string;
  calories?: number;
}

export interface DayMeals {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snack: Meal;
  waterGoal: string;
}

export interface DayPlan {
  day: string;
  dayIndex: number;
  type: DayType;
  typeLabel: string;
  walk: {
    duration: string;
    notes?: string;
  };
  workout: {
    title: string;
    exercises: WorkoutExercise[];
    notes?: string;
  };
  meals: DayMeals;
  nutritionFocus: string;
}

export type WeeklyPlan = DayPlan[];

export type ChecklistKey = 'walk' | 'workout' | 'meals' | 'water';

export interface DayProgress {
  date: string;
  dayIndex: number;
  checks: Record<ChecklistKey, boolean>;
}

export type ProgressStore = Record<string, DayProgress>;

export interface ShoppingList {
  proteins: string[];
  carbohydrates: string[];
  vegetablesAndFruits: string[];
  fats: string[];
  additional: string[];
}
