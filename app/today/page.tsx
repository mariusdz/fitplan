'use client';

import { useEffect, useState } from 'react';
import { DayPlan, ChecklistKey } from '@/types/plan';
import { getDayProgress, toggleCheck } from '@/lib/storage';
import { useLanguage } from '@/lib/i18n';
import SectionTitle from '@/components/SectionTitle';
import ProgressCheckbox from '@/components/ProgressCheckbox';
import MealCard from '@/components/MealCard';
import WorkoutCard from '@/components/WorkoutCard';
import { Droplets, Footprints, Dumbbell, Utensils } from 'lucide-react';

export default function TodayPage() {
  const { t, currentPlan } = useLanguage();
  const [todayPlan, setTodayPlan] = useState<DayPlan | null>(null);
  const [checks, setChecks] = useState<Record<ChecklistKey, boolean>>({
    walk: false,
    workout: false,
    meals: false,
    water: false,
  });
  const [dateKey, setDateKey] = useState<string>('');
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const day = now.getDay();
    const index = day === 0 ? 6 : day - 1;
    const plan = currentPlan[index];
    const dKey = now.toISOString().split('T')[0];

    setTodayPlan(plan);
    setDayIndex(index);
    setDateKey(dKey);

    const saved = getDayProgress(dKey);
    if (saved) {
      setChecks(saved.checks);
    }
  }, [currentPlan]);

  const handleToggle = (key: ChecklistKey) => {
    if (!dateKey) return;
    const updated = toggleCheck(dateKey, dayIndex, key);
    setChecks({ ...updated.checks });
  };

  if (!mounted || !todayPlan) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-sm text-gray-400">{t('loading')}</p>
      </div>
    );
  }

  const checkItems: { key: ChecklistKey; label: string }[] = [
    { key: 'walk', label: t('today.checkWalk') },
    { key: 'workout', label: t('today.checkWorkout') },
    { key: 'meals', label: t('today.checkMeals') },
    { key: 'water', label: t('today.checkWater') },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <SectionTitle subtitle={todayPlan.typeLabel}>{todayPlan.day}</SectionTitle>
        <span className="flex-shrink-0 text-xs font-medium text-accent bg-accent-light px-3 py-1.5 rounded-full mt-1">
          {todayPlan.nutritionFocus}
        </span>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Footprints size={16} className="text-accent" /> {t('today.morningWalk')}
        </h3>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">{t('today.duration')}</span>{' '}
            {todayPlan.walk.duration}
          </p>
          {todayPlan.walk.notes && (
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">{todayPlan.walk.notes}</p>
          )}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Utensils size={16} className="text-accent" /> {t('today.nutrition')}
        </h3>
        <div className="space-y-3">
          <MealCard title="Breakfast" meal={todayPlan.meals.breakfast} variant="compact" />
          <MealCard title="Lunch" meal={todayPlan.meals.lunch} variant="compact" />
          <MealCard title="Dinner" meal={todayPlan.meals.dinner} variant="compact" />
          <MealCard title="Snack" meal={todayPlan.meals.snack} variant="compact" />
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-600 bg-sky-50 border border-sky-100 rounded-xl px-4 py-3">
          <Droplets size={14} className="text-sky-500" />
          {t('today.waterGoal')} {todayPlan.meals.waterGoal}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Dumbbell size={16} className="text-accent" /> {todayPlan.workout.title}
        </h3>
        {todayPlan.workout.notes && (
          <p className="text-xs text-gray-500 mb-3 leading-relaxed">{todayPlan.workout.notes}</p>
        )}
        <div className="space-y-3">
          {todayPlan.workout.exercises.map((exercise, i) => (
            <WorkoutCard key={i} exercise={exercise} index={i} />
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">{t('today.dailyChecklist')}</h3>
        <div className="space-y-2">
          {checkItems.map((item) => (
            <ProgressCheckbox
              key={item.key}
              label={item.label}
              checked={checks[item.key]}
              onChange={() => handleToggle(item.key)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
