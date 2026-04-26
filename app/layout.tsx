import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { LanguageProvider } from '@/lib/i18n';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FitPlan — Your Daily Fitness & Nutrition Guide',
  description: 'Personalized fitness and nutrition plan for busy professionals',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#fafafa',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <Header />
          <main className="max-w-lg mx-auto px-4 pt-5 pb-28">{children}</main>
          <BottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
