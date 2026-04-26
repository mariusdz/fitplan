'use client';

import { WorkoutExercise } from '@/types/plan';
import { useLanguage } from '@/lib/i18n';
import { Shield } from 'lucide-react';

interface WorkoutCardProps {
  exercise: WorkoutExercise;
  index: number;
}

export default function WorkoutCard({ exercise, index }: WorkoutCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-start gap-3 mb-3">
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center mt-0.5">
          {index + 1}
        </span>
        <div>
          <h4 className="text-base font-semibold text-gray-900">{exercise.name}</h4>
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2 py-0.5 rounded-md">
              {exercise.sets} {t('workout.sets')}
            </span>
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2 py-0.5 rounded-md">
              {exercise.repsOrTime}
            </span>
            <span className="text-xs font-medium text-gray-600 bg-gray-50 px-2 py-0.5 rounded-md">
              {exercise.rest} {t('workout.rest')}
            </span>
          </div>
        </div>
      </div>

      {exercise.kneeSafetyNote && (
        <div className="flex items-start gap-2 mt-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
          <Shield size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed">{exercise.kneeSafetyNote}</p>
        </div>
      )}
    </div>
  );
}
