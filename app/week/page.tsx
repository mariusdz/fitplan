'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import SectionTitle from '@/components/SectionTitle';
import MealCard from '@/components/MealCard';
import { ChevronDown } from 'lucide-react';

export default function WeekPage() {
  const { t, currentPlan } = useLanguage();
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const toggleDay = (index: number) => {
    setExpandedDay(expandedDay === index ? null : index);
  };

  return (
    <div className="space-y-4">
      <SectionTitle subtitle={t('week.subtitle')}>{t('week.title')}</SectionTitle>

      {currentPlan.map((plan) => (
        <div
          key={plan.dayIndex}
          className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        >
          <button
            onClick={() => toggleDay(plan.dayIndex)}
            className="w-full flex items-center justify-between p-5 text-left"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-900">{plan.day}</span>
                <span className="text-[10px] font-medium uppercase tracking-wider bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {plan.typeLabel}
                </span>
              </div>
              <p className="text-xs text-gray-500">{plan.nutritionFocus}</p>
            </div>
            <ChevronDown
              size={18}
              className={`text-gray-400 transition-transform duration-300 ${
                expandedDay === plan.dayIndex ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expandedDay === plan.dayIndex && (
            <div className="px-5 pb-5 space-y-5 border-t border-gray-50">
              <div className="pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  {t('week.walk')}
                </p>
                <p className="text-sm text-gray-700">{plan.walk.duration}</p>
                {plan.walk.notes && (
                  <p className="text-xs text-gray-500 mt-1">{plan.walk.notes}</p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  {t('week.workout')}
                </p>
                <p className="text-sm font-medium text-gray-900 mb-2">{plan.workout.title}</p>
                <div className="space-y-2">
                  {plan.workout.exercises.map((ex, i) => (
                    <div
                      key={i}
                      className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3 flex items-start justify-between gap-3"
                    >
                      <span className="font-medium text-gray-900">{ex.name}</span>
                      <span className="text-xs text-gray-500 flex-shrink-0">
                        {ex.sets} &times; {ex.repsOrTime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  {t('week.meals')}
                </p>
                <div className="space-y-2">
                  <MealCard title="Breakfast" meal={plan.meals.breakfast} variant="compact" />
                  <MealCard title="Lunch" meal={plan.meals.lunch} variant="compact" />
                  <MealCard title="Dinner" meal={plan.meals.dinner} variant="compact" />
                  <MealCard title="Snack" meal={plan.meals.snack} variant="compact" />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
