'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice, getCategoryLabel, getPrimaryImage } from '@/lib/products';
import { useLanguage } from '@/lib/language-context';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useLanguage();
  const imageSrc = getPrimaryImage(product);

  return (
    <Link href={`/product/${product.id}`} className="block h-full">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.2rem] bg-secondary transition-transform duration-300 hover:scale-[1.02]">
        <div className="relative aspect-square w-full overflow-hidden bg-gray-200 sm:h-52 md:h-64 sm:aspect-auto">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-300"
          />
          {product.is_sold_out ? (
            <div className="absolute inset-x-1 top-1 rounded-full bg-rose-500/90 px-1 py-0.5 text-center text-[8px] font-semibold uppercase tracking-[0.08em] text-white sm:inset-x-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs sm:tracking-[0.18em]">
              Sold out
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col space-y-1 p-3 sm:p-4">
          <span className="inline-block w-fit rounded-full bg-white px-1.5 py-0.5 text-[8px] font-semibold text-primary sm:px-3 sm:py-1 sm:text-xs">
            {getCategoryLabel(product.category, language)}
          </span>

          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground sm:text-lg">
            {product.name}
          </h3>

          <p className="hidden line-clamp-2 text-xs text-muted-foreground sm:block sm:text-sm">{product.description}</p>

          <div className="mt-auto border-t border-border pt-2 sm:pt-2">
            <p className="text-sm font-bold leading-tight text-primary sm:text-lg">{formatPrice(product.price, language)}</p>
          </div>

          {product.colors.length > 0 && (
            <div className="hidden gap-2 pt-2 sm:flex">
              {product.colors.slice(0, 3).map((color) => (
                <div
                  key={color}
                  className="w-4 h-4 rounded-full border border-border"
                  style={{
                    backgroundColor: getColorValue(color),
                  }}
                  title={color}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-xs text-muted-foreground">+{product.colors.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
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
