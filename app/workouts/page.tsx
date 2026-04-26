'use client';

import { useLanguage } from '@/lib/i18n';
import SectionTitle from '@/components/SectionTitle';
import WorkoutCard from '@/components/WorkoutCard';
import { Footprints, Shield } from 'lucide-react';

export default function WorkoutsPage() {
  const { t, currentPlan } = useLanguage();

  return (
    <div className="space-y-10">
      <SectionTitle subtitle={t('workouts.subtitle')}>{t('workouts.title')}</SectionTitle>

      {currentPlan.map((plan) => (
        <section key={plan.dayIndex}>
          <div className="flex items-center justify-between mb-3 sticky top-16 bg-gray-50/95 backdrop-blur py-2 -mx-4 px-4 z-10">
            <h3 className="text-sm font-semibold text-gray-900">{plan.day}</h3>
            <span className="text-[10px] font-medium uppercase tracking-wider bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {plan.typeLabel}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Footprints size={14} className="text-accent" />
              <p className="text-sm font-medium text-gray-900">
                {t('day.walk')} {plan.walk.duration}
              </p>
            </div>
            {plan.walk.notes && (
              <p className="text-xs text-gray-500 ml-6">{plan.walk.notes}</p>
            )}
          </div>

          {plan.workout.exercises.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {plan.workout.title}
              </p>
              {plan.workout.notes && (
                <p className="text-xs text-gray-500 -mt-2">{plan.workout.notes}</p>
              )}
              {plan.workout.exercises.map((exercise, i) => (
                <WorkoutCard key={i} exercise={exercise} index={i} />
              ))}
            </div>
          )}
        </section>
      ))}

      <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100">
        <Shield size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-800 leading-relaxed">{t('workouts.safetyTitle')}</p>
      </div>
    </div>
  );
}
