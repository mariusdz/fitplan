'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { WeeklyPlan, ShoppingList } from '@/types/plan';
import { weeklyPlan as weeklyPlanEn, shoppingList as shoppingListEn } from '@/data/weeklyPlan';
import { weeklyPlan as weeklyPlanLt, shoppingList as shoppingListLt } from '@/data/weeklyPlanLt';

export type Lang = 'en' | 'lt';

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  currentPlan: WeeklyPlan;
  currentShoppingList: ShoppingList;
}

const translations = {
  en: {
    'nav.today': 'Today',
    'nav.week': 'Week',
    'nav.meals': 'Meals',
    'nav.workouts': 'Workouts',
    'nav.progress': 'Progress',
    'nav.cta': 'Get Started',
    'header.subtitle': 'For busy professionals',
    'home.title': 'Your personal fitness plan',
    'home.subtitle': 'Built for a busy schedule, knee-friendly exercises, and realistic meals.',
    'home.todayBtn': "View today's plan",
    'home.weekBtn': 'Weekly plan',
    'home.glance': 'Today at a glance',
    'home.disclaimer': 'Important:',
    'home.disclaimerText': 'This is not medical advice. If you experience pain or have health problems, consult a doctor or physiotherapist.',
    'today.morningWalk': 'Morning Walk',
    'today.duration': 'Duration:',
    'today.nutrition': "Today's Nutrition",
    'today.waterGoal': 'Water goal:',
    'today.dailyChecklist': 'Daily Checklist',
    'today.checkWalk': 'I completed the walk',
    'today.checkWorkout': 'I completed the workout',
    'today.checkMeals': 'I followed the meal plan',
    'today.checkWater': 'I drank enough water',
    'week.title': 'Weekly Plan',
    'week.subtitle': 'Tap a day to see full details',
    'week.walk': 'Walk',
    'week.workout': 'Workout',
    'week.meals': 'Meals',
    'meals.title': 'Weekly Menu',
    'meals.subtitle': 'Realistic, healthier Lithuanian-style meals',
    'meals.shoppingList': 'Shopping List',
    'meals.proteins': 'Proteins',
    'meals.carbs': 'Carbohydrates',
    'meals.vegFruits': 'Vegetables & Fruits',
    'meals.fats': 'Fats',
    'meals.additional': 'Additional',
    'meal.breakfast': 'Breakfast',
    'meal.lunch': 'Lunch',
    'meal.dinner': 'Dinner',
    'meal.snack': 'Snack',
    'meal.kcal': 'kcal',
    'workouts.title': 'Weekly Workouts',
    'workouts.subtitle': 'Knee-friendly exercises only',
    'workouts.safetyTitle': 'All exercises are selected to minimize knee load. Avoid any movement that causes pain. Prioritize form over intensity. If an exercise feels uncomfortable, skip it and move to the next one.',
    'workout.sets': 'sets',
    'workout.rest': 'rest',
    'progress.title': 'Your Progress',
    'progress.subtitle': 'Keep showing up. Consistency wins.',
    'progress.stats': '{{completed}} of {{total}} tasks completed this week',
    'progress.dailyBreakdown': 'Daily Breakdown',
    'progress.motivation.low': 'The beginning matters most — continue calmly.',
    'progress.motivation.mid': 'Good rhythm — keep the direction.',
    'progress.motivation.high': 'Excellent! The system is working.',
    'loading': "Loading today's plan...",
    'day.walk': 'Walk:',
    'day.workout': 'Workout:',
    'day.focus': 'Focus:',
  },
  lt: {
    'nav.today': 'Šiandien',
    'nav.week': 'Savaitė',
    'nav.meals': 'Mityba',
    'nav.workouts': 'Treniruotės',
    'nav.progress': 'Progresas',
    'nav.cta': 'Pradėti',
    'header.subtitle': 'Užimtiems profesionalams',
    'home.title': 'Jūsų asmeninis fitneso planas',
    'home.subtitle': 'Sukurta užimtam grafikui, kelių sąnariams draugiški pratimai ir realistiškas maistas.',
    'home.todayBtn': 'Žiūrėti šiandienos planą',
    'home.weekBtn': 'Savaitės planas',
    'home.glance': 'Šiandienos apžvalga',
    'home.disclaimer': 'Svarbu:',
    'home.disclaimerText': 'Tai nėra medicininė konsultacija. Jei jaučiate skausmą ar turite sveikatos problemų, kreipkitės į gydytoją ar fizioterapeutą.',
    'today.morningWalk': 'Rytinis pasivaikščiojimas',
    'today.duration': 'Trukmė:',
    'today.nutrition': 'Šiandienos mityba',
    'today.waterGoal': 'Vandens norma:',
    'today.dailyChecklist': 'Dienos kontrolinis sąrašas',
    'today.checkWalk': 'Atlikau pasivaikščiojimą',
    'today.checkWorkout': 'Atlikau treniruotę',
    'today.checkMeals': 'Laikiausi mitybos plano',
    'today.checkWater': 'Išgėriau pakankamai vandens',
    'week.title': 'Savaitės planas',
    'week.subtitle': 'Bakstelėkite dieną, kad pamatytumėte detales',
    'week.walk': 'Pasivaikščiojimas',
    'week.workout': 'Treniruotė',
    'week.meals': 'Mityba',
    'meals.title': 'Savaitės meniu',
    'meals.subtitle': 'Realistiškas, sveikesnis lietuviškas maistas',
    'meals.shoppingList': 'Pirkinių sąrašas',
    'meals.proteins': 'Baltymai',
    'meals.carbs': 'Angliavandeniai',
    'meals.vegFruits': 'Daržovės ir vaisiai',
    'meals.fats': 'Riebalai',
    'meals.additional': 'Papildomi produktai',
    'meal.breakfast': 'Pusryčiai',
    'meal.lunch': 'Pietūs',
    'meal.dinner': 'Vakarienė',
    'meal.snack': 'Užkandis',
    'meal.kcal': 'kcal',
    'workouts.title': 'Savaitės treniruotės',
    'workouts.subtitle': 'Tik kelių sąnariams draugiški pratimai',
    'workouts.safetyTitle': 'Visi pratimai parinkti taip, kad sumažintų kelių apkrovą. Venkite bet kokio judesio, sukeliančio skausmą. Pirmenybę teikite technikai, o ne intensyvumui. Jei pratimas nepatogus, praleiskite jį ir pereikite prie kito.',
    'workout.sets': 'serijos',
    'workout.rest': 'poilsis',
    'progress.title': 'Jūsų progresas',
    'progress.subtitle': 'Tęskite toliau. Nuoseklumas nugali.',
    'progress.stats': 'Šią savaitę atlikta {{completed}} iš {{total}} užduočių',
    'progress.dailyBreakdown': 'Dienų išskaidymas',
    'progress.motivation.low': 'Pradžia yra svarbiausia — tęskite ramiai.',
    'progress.motivation.mid': 'Geras ritmas — laikykitės krypties.',
    'progress.motivation.high': 'Puiku! Sistema veikia.',
    'loading': 'Įkeliamas šiandienos planas...',
    'day.walk': 'Pasivaikščiojimas:',
    'day.workout': 'Treniruotė:',
    'day.focus': 'Fokusas:',
  },
};

const LanguageContext = createContext<I18nContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('fitness-lang') as Lang;
    if (saved === 'lt' || saved === 'en') setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('fitness-lang', l);
  };

  const t = (key: string, vars?: Record<string, string | number>): string => {
    const dict = translations[lang] as Record<string, string>;
    let text = dict[key] || key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        text = text.replace(new RegExp(`{{${k}}}`, 'g'), String(v));
      });
    }
    return text;
  };

  const currentPlan = lang === 'lt' ? weeklyPlanLt : weeklyPlanEn;
  const currentShoppingList = lang === 'lt' ? shoppingListLt : shoppingListEn;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, currentPlan, currentShoppingList }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
