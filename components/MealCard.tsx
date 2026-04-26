'use client';

import { Meal } from '@/types/plan';
import { useLanguage } from '@/lib/i18n';

interface MealCardProps {
  title: string;
  meal: Meal;
  variant?: 'default' | 'compact';
}

export default function MealCard({ title, meal, variant = 'default' }: MealCardProps) {
  const { t } = useLanguage();

  const titleMap: Record<string, string> = {
    Breakfast: t('meal.breakfast'),
    Lunch: t('meal.lunch'),
    Dinner: t('meal.dinner'),
    Snack: t('meal.snack'),
    Pusryčiai: t('meal.breakfast'),
    Pietūs: t('meal.lunch'),
    Vakarienė: t('meal.dinner'),
    Užkandis: t('meal.snack'),
  };

  const displayTitle = titleMap[title] || title;

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1">
          {displayTitle}
        </p>
        <p className="text-sm font-medium text-gray-900">{meal.name}</p>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{meal.description}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1">
            {displayTitle}
          </p>
          <h4 className="text-base font-semibold text-gray-900">{meal.name}</h4>
        </div>
        {meal.calories && (
          <span className="flex-shrink-0 text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">
            {meal.calories} {t('meal.kcal')}
          </span>
        )}
      </div>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{meal.description}</p>
    </div>
  );
}
