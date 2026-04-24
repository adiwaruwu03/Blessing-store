'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import {
  formatPrice,
  getCategoryLabel,
  getGenderLabel,
  getProductSpecificationEntries,
} from '@/lib/products';
import { Product } from '@/lib/types';
import { ProductCard } from './product-card';
import { ProductDetailContent } from './product-detail-content';
import { ProductGallery } from './product-gallery';

interface ProductPageContentProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductPageContent({ product, relatedProducts }: ProductPageContentProps) {
  const { language, t } = useLanguage();

  const categoryLabel = getCategoryLabel(product.category, language);
  const genderLabel = getGenderLabel(product.gender, language);
  const categoryHref = `/category/${product.gender}`;
  const specificationEntries = getProductSpecificationEntries(product);

  return (
    <main className="min-h-screen bg-white pb-32">
      <div className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 md:py-4">
          <div className="flex items-center gap-2 text-[11px] md:text-sm">
            <Link href="/" className="text-primary hover:text-primary/80">
              {t('home')}
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href={categoryHref} className="text-primary hover:text-primary/80">
              {genderLabel}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground truncate max-w-[150px] md:max-w-none">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <ProductGallery images={product.images} alt={product.name} />
          <ProductDetailContent product={product} categoryHref={categoryHref} />
        </div>

        <div className="mt-12 md:mt-20 border-t border-border pt-10 md:pt-12">
          <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6">{t('specification')}</h2>
          <div className="grid grid-cols-2 gap-0 border-t border-gray-100">
              <div className="py-2.5 md:py-3 pr-4 border-b border-gray-100">
                <p className="text-xs md:text-sm text-gray-500">{t('gender')}</p>
              </div>
              <div className="py-2.5 md:py-3 pl-4 border-b border-gray-100">
                <p className="text-xs md:text-sm text-black">{genderLabel}</p>
              </div>

              <div className="py-2.5 md:py-3 pr-4 border-b border-gray-100">
                <p className="text-xs md:text-sm text-gray-500">{t('category')}</p>
              </div>
            <div className="py-2.5 md:py-3 pl-4 border-b border-gray-100">
              <p className="text-xs md:text-sm text-black">{categoryLabel}</p>
            </div>

            <div className="py-2.5 md:py-3 pr-4 border-b border-gray-100">
              <p className="text-xs md:text-sm text-gray-500">{t('price')}</p>
            </div>
            <div className="py-2.5 md:py-3 pl-4 border-b border-gray-100">
              <p className="text-xs md:text-sm text-black">{formatPrice(product.price, language)}</p>
            </div>

            {product.colors.length > 0 && (
              <>
                <div className="py-2.5 md:py-3 pr-4 border-b border-gray-100">
                  <p className="text-xs md:text-sm text-gray-500">{t('availableColors')}</p>
                </div>
                <div className="py-2.5 md:py-3 pl-4 border-b border-gray-100">
                  <p className="text-xs md:text-sm text-black">{product.colors.join(', ')}</p>
                </div>
              </>
            )}

            {product.sizes.length > 0 && (
              <>
                <div className="py-2.5 md:py-3 pr-4 border-b border-gray-100">
                  <p className="text-xs md:text-sm text-gray-500">{t('availableSizes')}</p>
                </div>
                <div className="py-2.5 md:py-3 pl-4 border-b border-gray-100">
                  <p className="text-xs md:text-sm text-black">{product.sizes.join(', ')}</p>
                </div>
              </>
            )}

            {specificationEntries.map((entry, index) => {
              const isLast = index === specificationEntries.length - 1;
              return (
                <div key={entry.key} className="contents">
                  <div className={`py-2.5 md:py-3 pr-4 ${isLast ? '' : 'border-b border-gray-100'}`}>
                    <p className="text-xs md:text-sm text-gray-500">{formatSpecificationLabel(entry.key)}</p>
                  </div>
                  <div className={`py-2.5 md:py-3 pl-4 ${isLast ? '' : 'border-b border-gray-100'}`}>
                    <p className="text-xs md:text-sm text-black">{entry.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-10">
          <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4">{t('description')}</h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16 md:mt-20 border-t border-border pt-10 md:pt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">{t('relatedProducts')}</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-4 lg:grid-cols-5 lg:gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function formatSpecificationLabel(key: string) {
  return key
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
}
