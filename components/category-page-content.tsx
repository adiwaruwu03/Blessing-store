'use client';

import { useMemo, useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { getCategoryLabel } from '@/lib/products';
import { Gender, Product } from '@/lib/types';
import { ProductCard } from './product-card';

interface CategoryPageContentProps {
  gender: Gender;
  products: Product[];
}

export function CategoryPageContent({ gender, products }: CategoryPageContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { language, t } = useLanguage();

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) {
      return products;
    }

    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const availableCategories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <main className="min-h-screen bg-white pb-32 md:pb-0">
      <div className="mx-auto max-w-7xl px-2 pt-6 pb-3 sm:px-6 sm:pt-7 sm:pb-4 lg:px-8">
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-2.5 py-1 md:px-6 md:py-2 rounded-full text-[10px] md:text-base font-medium transition-colors border ${
              !selectedCategory
                ? 'bg-foreground text-white border-foreground'
                : 'bg-white text-foreground border-gray-300 hover:border-foreground'
            }`}
          >
            {t('all')}
          </button>

          {availableCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-2.5 py-1 md:px-6 md:py-2 rounded-full text-[10px] md:text-base font-medium transition-colors border ${
                selectedCategory === category
                  ? 'bg-foreground text-white border-foreground'
                  : 'bg-white text-foreground border-gray-300 hover:border-foreground'
              }`}
            >
              {getCategoryLabel(category, language)}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-2 pb-10 sm:px-6 sm:pt-3 sm:pb-12 lg:px-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-4 lg:grid-cols-5 lg:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <p className="text-lg text-muted-foreground">{t('noProducts')}</p>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-primary hover:text-primary/80 font-medium"
            >
              {t('clearFilters')}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
