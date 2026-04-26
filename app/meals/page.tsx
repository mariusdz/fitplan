'use client';

import { useLanguage } from '@/lib/i18n';
import SectionTitle from '@/components/SectionTitle';
import MealCard from '@/components/MealCard';
import { ShoppingBasket } from 'lucide-react';

export default function MealsPage() {
  const { t, currentPlan, currentShoppingList } = useLanguage();

  return (
    <div className="space-y-10">
      <SectionTitle subtitle={t('meals.subtitle')}>{t('meals.title')}</SectionTitle>

      {currentPlan.map((plan) => (
        <section key={plan.dayIndex}>
          <h3 className="text-sm font-semibold text-gray-900 mb-3 sticky top-16 bg-gray-50/95 backdrop-blur py-2 -mx-4 px-4 z-10">
            {plan.day}
          </h3>
          <div className="space-y-3">
            <MealCard title="Breakfast" meal={plan.meals.breakfast} />
            <MealCard title="Lunch" meal={plan.meals.lunch} />
            <MealCard title="Dinner" meal={plan.meals.dinner} />
            <MealCard title="Snack" meal={plan.meals.snack} />
          </div>
        </section>
      ))}

      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6">
          <ShoppingBasket size={18} className="text-accent" />
          <h3 className="text-base font-semibold text-gray-900">{t('meals.shoppingList')}</h3>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              {t('meals.proteins')}
            </p>
            <ul className="space-y-1.5">
              {currentShoppingList.proteins.map((item, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              {t('meals.carbs')}
            </p>
            <ul className="space-y-1.5">
              {currentShoppingList.carbohydrates.map((item, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              {t('meals.vegFruits')}
            </p>
            <ul className="space-y-1.5">
              {currentShoppingList.vegetablesAndFruits.map((item, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              {t('meals.fats')}
            </p>
            <ul className="space-y-1.5">
              {currentShoppingList.fats.map((item, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              {t('meals.additional')}
            </p>
            <ul className="space-y-1.5">
              {currentShoppingList.additional.map((item, i) => (
                <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-accent mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
