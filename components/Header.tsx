'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

export default function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight text-gray-900">
          FitPlan
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-[10px] uppercase tracking-widest text-gray-400 font-medium">
            {t('header.subtitle')}
          </span>
          <button
            onClick={() => setLang(lang === 'en' ? 'lt' : 'en')}
            className="text-[10px] font-bold uppercase tracking-wider border border-gray-200 rounded-lg px-2.5 py-1.5 hover:bg-gray-50 transition-colors text-gray-600"
          >
            {lang === 'en' ? 'LT' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
