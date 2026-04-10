'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import {
  formatPrice,
  getCategoryLabel,
  getGenderLabel,
  getPrimaryImage,
  getProductSpecificationEntries,
} from '@/lib/products';
import { Product } from '@/lib/types';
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
    <main className="min-h-screen bg-white">
      <div className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-primary hover:text-primary/80">
              {t('home')}
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href={categoryHref} className="text-primary hover:text-primary/80">
              {genderLabel}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ProductGallery images={product.images} alt={product.name} />
          <ProductDetailContent product={product} categoryHref={categoryHref} />
        </div>

        <div className="mt-20 border-t border-border pt-12">
          <h2 className="text-xl font-semibold text-foreground mb-6">{t('specification')}</h2>
          <div className="grid grid-cols-2 gap-0">
              <div className="py-3 pr-4 border-b border-gray-100">
                <p className="text-sm text-gray-500">{t('gender')}</p>
              </div>
              <div className="py-3 pl-4 border-b border-gray-100">
                <p className="text-sm text-black">{genderLabel}</p>
              </div>

              <div className="py-3 pr-4 border-b border-gray-100">
                <p className="text-sm text-gray-500">{t('category')}</p>
              </div>
            <div className="py-3 pl-4 border-b border-gray-100">
              <p className="text-sm text-black">{categoryLabel}</p>
            </div>

            <div className="py-3 pr-4 border-b border-gray-100">
              <p className="text-sm text-gray-500">{t('price')}</p>
            </div>
            <div className="py-3 pl-4 border-b border-gray-100">
              <p className="text-sm text-black">{formatPrice(product.price, language)}</p>
            </div>

            {product.colors.length > 0 && (
              <>
                <div className="py-3 pr-4 border-b border-gray-100">
                  <p className="text-sm text-gray-500">{t('availableColors')}</p>
                </div>
                <div className="py-3 pl-4 border-b border-gray-100">
                  <p className="text-sm text-black">{product.colors.join(', ')}</p>
                </div>
              </>
            )}

            {product.sizes.length > 0 && (
              <>
                <div className="py-3 pr-4 border-b border-gray-100">
                  <p className="text-sm text-gray-500">{t('availableSizes')}</p>
                </div>
                <div className="py-3 pl-4 border-b border-gray-100">
                  <p className="text-sm text-black">{product.sizes.join(', ')}</p>
                </div>
              </>
            )}

            {specificationEntries.map((entry, index) => {
              const isLast = index === specificationEntries.length - 1;
              return (
                <div key={entry.key} className="contents">
                  <div className={`py-3 pr-4 ${isLast ? '' : 'border-b border-gray-100'}`}>
                    <p className="text-sm text-gray-500">{formatSpecificationLabel(entry.key)}</p>
                  </div>
                  <div className={`py-3 pl-4 ${isLast ? '' : 'border-b border-gray-100'}`}>
                    <p className="text-sm text-black">{entry.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-12">
          <h2 className="text-xl font-semibold text-foreground mb-4">{t('description')}</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-border pt-12">
            <h2 className="text-3xl font-bold text-foreground mb-8">{t('relatedProducts')}</h2>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 md:grid-cols-4 md:gap-4 lg:grid-cols-5 lg:gap-4">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <div className="group relative overflow-hidden rounded-[1.2rem] bg-secondary transition-transform duration-300 hover:scale-[1.02] cursor-pointer">
                    <div className="relative h-24 w-full overflow-hidden bg-gray-200 sm:h-52 md:h-64">
                      <Image
                        src={getPrimaryImage(relatedProduct)}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="space-y-1 p-1.5 sm:p-4">
                      <h3 className="line-clamp-2 text-[11px] font-semibold leading-snug text-foreground sm:text-lg">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-[11px] font-bold leading-tight text-primary sm:text-lg">
                        {formatPrice(relatedProduct.price, language)}
                      </p>
                    </div>
                  </div>
                </Link>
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
