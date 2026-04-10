'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { Button } from '@/components/ui/button';
import {
  formatPrice,
  getCategoryLabel,
  getGenderLabel,
  getProductSpecificationEntries,
} from '@/lib/products';
import { useLanguage } from '@/lib/language-context';
import { interpolateTranslation } from '@/lib/translations';
import { Product } from '@/lib/types';

interface ProductDetailContentProps {
  product: Product;
  categoryHref: string;
}

export function ProductDetailContent({ product, categoryHref }: ProductDetailContentProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? '');
  const { language, t } = useLanguage();

  const categoryLabel = getCategoryLabel(product.category, language);
  const genderLabel = getGenderLabel(product.gender, language);
  const specificationEntries = getProductSpecificationEntries(product);

  const whatsappMessage = useMemo(
    () =>
      interpolateTranslation(t('productInquiryMessage'), {
        product: product.name,
        color: selectedColor || '-',
        size: selectedSize || '-',
      }),
    [product.name, selectedColor, selectedSize, t]
  );

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full border border-primary bg-white px-3 py-1 text-xs font-semibold text-primary mb-3">
              {categoryLabel}
            </span>
            {product.is_sold_out ? (
              <span className="inline-block rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 mb-3">
                {t('soldOut')}
              </span>
            ) : null}
          </div>
        </div>
        <h1 className="text-4xl font-bold text-foreground text-balance">{product.name}</h1>
        <p className="text-xl text-muted-foreground">{product.description}</p>
      </div>

      <div className="text-4xl font-bold text-primary">{formatPrice(product.price, language)}</div>

      {product.colors.length > 0 && (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-foreground">{t('selectColor')}</label>
          <div className="flex gap-3 flex-wrap">
            {product.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                  selectedColor === color
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary'
                }`}
              >
                <div
                  className="w-4 h-4 rounded-full border border-border"
                  style={{ backgroundColor: getColorValue(color) }}
                />
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-foreground">{t('selectSize')}</label>
          <div className="grid grid-cols-4 gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                  selectedSize === size
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-primary'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3 pt-4">
        {product.is_sold_out ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700">
            {t('soldOutDescription')}
          </div>
        ) : (
          <WhatsAppButton
            message={whatsappMessage}
            className="w-full justify-center text-base"
            orderRequestPayload={{
              productId: product.id,
              productName: product.name,
              productCategory: product.category,
              productGender: product.gender,
              productPrice: product.price,
              selectedColor,
              selectedSize,
              whatsappMessage,
            }}
          />
        )}
        <Link href={categoryHref} className="block">
          <Button variant="outline" className="w-full">
            {t('backToCategory')} {genderLabel}
          </Button>
        </Link>
      </div>

      <div className="border-t border-border pt-6 space-y-4">
        <div>
          <h3 className="font-semibold text-foreground mb-2">{t('productDetails')}</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              {t('gender')}: {genderLabel}
            </li>
            <li>
              {t('type')}: {categoryLabel}
            </li>
            {product.colors.length > 0 && (
              <li>
                {t('availableColors')}: {product.colors.join(', ')}
              </li>
            )}
            {product.sizes.length > 0 && (
              <li>
                {t('availableSizes')}: {product.sizes.join(', ')}
              </li>
            )}
          </ul>
        </div>

        {specificationEntries.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-2">{t('specification')}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {specificationEntries.map((entry) => (
                <li key={entry.key}>
                  {formatSpecificationLabel(entry.key)}: {entry.value}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function formatSpecificationLabel(key: string) {
  return key
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
}

function getColorValue(colorName: string): string {
  const normalizedColor = colorName.trim().toLowerCase();
  const colorMap: Record<string, string> = {
    black: '#000000',
    hitam: '#000000',
    white: '#FFFFFF',
    putih: '#FFFFFF',
    navy: '#001F3F',
    charcoal: '#36454F',
    arang: '#36454F',
    gray: '#808080',
    'abu-abu': '#808080',
    'light blue': '#ADD8E6',
    'biru muda': '#ADD8E6',
    pink: '#FFC0CB',
    'merah muda': '#FFC0CB',
    brown: '#8B4513',
    cokelat: '#8B4513',
    burgundy: '#800020',
    gold: '#FFD700',
    emas: '#FFD700',
    'light pink': '#FFB6C1',
    'pink muda': '#FFB6C1',
    cream: '#FFFDD0',
    krem: '#FFFDD0',
    beige: '#F5F5DC',
    nude: '#E5C5B8',
  };

  return colorMap[normalizedColor] || '#CCCCCC';
}
