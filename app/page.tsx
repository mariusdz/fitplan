'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Activity, Info } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import DayOverviewCard from '@/components/DayOverviewCard';

export default function HomePage() {
  const { t, currentPlan } = useLanguage();
  const today = new Date();
  const day = today.getDay();
  const todayIndex = day === 0 ? 6 : day - 1;
  const todayPlan = currentPlan[todayIndex];

  return (
    <div className="space-y-8">
      <div className="pt-6 pb-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">
          {t('home.title')}
        </h1>
        <p className="text-gray-500 leading-relaxed max-w-sm">{t('home.subtitle')}</p>
      </div>

      <div className="flex flex-col gap-3 max-w-sm">
        <Link href="/today" className="btn-primary">
          {t('home.todayBtn')} <ArrowRight size={16} />
        </Link>
        <Link href="/week" className="btn-secondary">
          {t('home.weekBtn')} <Calendar size={16} />
        </Link>
      </div>

      {todayPlan && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Activity size={16} className="text-accent" />
            <h2 className="text-sm font-semibold text-gray-900">{t('home.glance')}</h2>
          </div>
          <DayOverviewCard plan={todayPlan} isToday />
        </section>
      )}

      <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100">
        <Info size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-800 leading-relaxed">
          <strong>{t('home.disclaimer')}</strong> {t('home.disclaimerText')}
        </p>
      </div>
    </div>
  );
}
