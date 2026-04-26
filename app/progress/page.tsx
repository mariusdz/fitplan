'use client';

import { useEffect, useState } from 'react';
import { getWeeklyStats, getWeekProgress } from '@/lib/storage';
import { useLanguage } from '@/lib/i18n';
import SectionTitle from '@/components/SectionTitle';
import { Award } from 'lucide-react';

function getDayLabel(dateStr: string): string {
  const daysEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const daysLt = ['Pir', 'Ant', 'Tre', 'Ket', 'Pen', 'Šeš', 'Sek'];
  const d = new Date(dateStr + 'T00:00:00');
  const dayIndex = d.getDay();
  const idx = dayIndex === 0 ? 6 : dayIndex - 1;
  const isLt = typeof window !== 'undefined' && localStorage.getItem('fitness-lang') === 'lt';
  return isLt ? daysLt[idx] : daysEn[idx];
}

export default function ProgressPage() {
  const { t } = useLanguage();
  const [stats, setStats] = useState({ completed: 0, total: 1, percentage: 0 });
  const [weekData, setWeekData] = useState<{ date: string; completed: number; total: number }[]>(
    []
  );

  useEffect(() => {
    setStats(getWeeklyStats());
    setWeekData(getWeekProgress());
  }, []);

  const getMotivation = (percentage: number): string => {
    if (percentage <= 30) return t('progress.motivation.low');
    if (percentage <= 70) return t('progress.motivation.mid');
    return t('progress.motivation.high');
  };

  return (
    <div className="space-y-8">
      <SectionTitle subtitle={t('progress.subtitle')}>{t('progress.title')}</SectionTitle>

      <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-light mb-4">
          <Award size={32} className="text-accent" />
        </div>
        <p className="text-5xl font-bold text-gray-900 mb-1">{stats.percentage}%</p>
        <p className="text-sm text-gray-500 mb-5">
          {t('progress.stats', { completed: stats.completed, total: stats.total })}
        </p>
        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
          <div
            className="bg-accent h-full rounded-full transition-all duration-700"
            style={{ width: `${stats.percentage}%` }}
          />
        </div>
      </div>

      <div className="bg-accent-light border border-accent/10 rounded-2xl p-5 text-center">
        <p className="text-sm font-medium text-accent-dark leading-relaxed">
          {getMotivation(stats.percentage)}
        </p>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">{t('progress.dailyBreakdown')}</h3>
        <div className="space-y-2">
          {weekData.map((day) => {
            const pct = Math.round((day.completed / day.total) * 100);
            return (
              <div
                key={day.date}
                className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4"
              >
                <span className="text-xs font-semibold text-gray-500 w-8">
                  {getDayLabel(day.date)}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-accent h-full rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-gray-600 w-10 text-right">
                  {day.completed}/{day.total}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
