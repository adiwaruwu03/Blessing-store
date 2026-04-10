'use client';

import { useLanguage } from '@/lib/language-context';
import { Product } from '@/lib/types';
import { ProductCard } from './product-card';

interface FeaturedSectionProps {
  products: Product[];
}

export function FeaturedSection({ products }: FeaturedSectionProps) {
  const { t } = useLanguage();

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-white py-18 md:py-24">
      <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(212,175,122,0.18),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              {t('featured')}
            </div>
            <h2 className="font-editorial text-4xl font-medium leading-[0.98] text-foreground text-balance md:text-6xl">
              {t('featuredCollectionTitle')}
            </h2>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">{t('featuredCollectionDescription')}</p>
          </div>

          <div className="rounded-3xl border border-primary/15 bg-[#faf6ef] px-5 py-4 text-sm text-muted-foreground shadow-sm">
            {products.length} {t('productsAvailable')}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:grid-cols-4 md:gap-4 lg:grid-cols-5 lg:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
