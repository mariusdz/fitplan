'use client';

import Link from 'next/link';
import { DayPlan } from '@/types/plan';
import { useLanguage } from '@/lib/i18n';
import { ArrowRight } from 'lucide-react';

interface DayOverviewCardProps {
  plan: DayPlan;
  isToday?: boolean;
}

export default function DayOverviewCard({ plan, isToday = false }: DayOverviewCardProps) {
  const { t } = useLanguage();

  return (
    <Link href="/today">
      <div
        className={`rounded-2xl border p-5 transition-all hover:shadow-md ${
          isToday
            ? 'bg-white border-accent/20 shadow-sm'
            : 'bg-gray-50 border-gray-100'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {plan.day}
            </span>
            {isToday && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-accent text-white px-2 py-0.5 rounded-full">
                {t('nav.today')}
              </span>
            )}
          </div>
          <ArrowRight size={16} className="text-gray-300" />
        </div>

        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
            {plan.typeLabel}
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm text-gray-600">
            <span className="font-medium text-gray-900">{t('day.walk')}</span> {plan.walk.duration}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium text-gray-900">{t('day.workout')}</span> {plan.workout.title}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium text-gray-900">{t('day.focus')}</span> {plan.nutritionFocus}
          </p>
        </div>
      </div>
    </Link>
  );
}
