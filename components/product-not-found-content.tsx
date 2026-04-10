'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export function ProductNotFoundContent() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">{t('productNotFound')}</h1>
        <Link href="/" className="text-primary hover:text-primary/80">
          {t('backToHome')}
        </Link>
      </div>
    </main>
  );
}
