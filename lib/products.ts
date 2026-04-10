import { unstable_noStore as noStore } from 'next/cache';
import { Language } from './translations';
import { getSupabaseClient, hasSupabaseEnv } from './supabase';
import { Gender, Product, ProductRow } from './types';

const PRODUCT_COLUMNS_BASE = `
  id,
  name,
  price,
  category,
  gender,
  is_active,
  is_sold_out,
  description,
  created_at,
  product_images (
    image_url
  ),
  product_sizes (
    size
  ),
  product_colors (
    color
  ),
  product_specifications (
    spec_key,
    spec_value
  )
`;

const PRODUCT_COLUMNS_WITH_FEATURED = `
  ${PRODUCT_COLUMNS_BASE.trim().replace('description,', 'is_featured,\n  description,')}
`;

const PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED = PRODUCT_COLUMNS_WITH_FEATURED.replace(
  '  is_sold_out,\n',
  ''
);

const genderLabels: Record<Gender, Record<Language, string>> = {
  pria: { id: 'Pria', en: 'Men' },
  wanita: { id: 'Wanita', en: 'Women' },
};

const categoryLabels: Record<string, Record<Language, string>> = {
  blazer: { id: 'Blazer', en: 'Blazer' },
  jas: { id: 'Jas', en: 'Suit' },
  kemeja: { id: 'Kemeja', en: 'Shirt' },
  celana: { id: 'Celana', en: 'Pants' },
  dress: { id: 'Dress', en: 'Dress' },
  top: { id: 'Atasan', en: 'Top' },
};

const availableProductImages = new Set([
  '/products/blazer-1.jpg',
  '/products/blazer-dress-1.jpg',
  '/products/blouse-1.jpg',
  '/products/dress-1.jpg',
  '/products/pants-1.jpg',
  '/products/shirt-1.jpg',
  '/products/suit-1.jpg',
  '/products/trousers-1.jpg',
]);

function isAvailableImagePath(imageUrl: string) {
  if (!imageUrl.startsWith('/products/')) {
    return true;
  }

  const normalizedPath = imageUrl.split('?')[0].split('#')[0];
  return availableProductImages.has(normalizedPath);
}

function normalizeProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    category: row.category,
    gender: row.gender === 'wanita' ? 'wanita' : 'pria',
    is_active: row.is_active ?? true,
    is_sold_out: Boolean(row.is_sold_out),
    is_featured: Boolean(row.is_featured),
    description: row.description ?? '',
    created_at: row.created_at,
    images: (row.product_images ?? [])
      .map((item) => item.image_url)
      .filter((value): value is string => Boolean(value))
      .filter((value) => isAvailableImagePath(value)),
    sizes: (row.product_sizes ?? [])
      .map((item) => item.size)
      .filter((value): value is string => Boolean(value)),
    colors: (row.product_colors ?? [])
      .map((item) => item.color)
      .filter((value): value is string => Boolean(value)),
    specifications: normalizeSpecifications(row),
  };
}

function normalizeSpecifications(row: ProductRow): Product['specifications'] {
  const specifications = row.product_specifications ?? [];

  if (specifications.length === 0) {
    return null;
  }

  return Object.fromEntries(
    specifications
      .filter((item) => item.spec_key && item.spec_value)
      .map((item) => [item.spec_key, item.spec_value])
  );
}

async function runProductQuery<T>(
  query: PromiseLike<{ data: T | null; error: { message: string } | null }>
) {
  const result = await query;

  if (result.error) {
    throw new Error(result.error.message);
  }

  return result.data;
}

function isMissingFeaturedColumnError(error: unknown) {
  return error instanceof Error && error.message.includes('column products.is_featured does not exist');
}

function isMissingSoldOutColumnError(error: unknown) {
  return error instanceof Error && error.message.includes('column products.is_sold_out does not exist');
}

function getSupabaseFallback<T>(fallback: T) {
  noStore();
  if (!hasSupabaseEnv()) {
    return fallback;
  }
  return undefined;
}

export async function getAllProducts() {
  const fallback = getSupabaseFallback<Product[]>([]);
  if (fallback !== undefined) {
    return fallback;
  }

  const supabase = getSupabaseClient();
  let data;

  try {
    data = await runProductQuery(
      supabase.from('products').select(PRODUCT_COLUMNS_WITH_FEATURED).order('created_at', { ascending: false })
    );
  } catch (error) {
    if (!isMissingFeaturedColumnError(error) && !isMissingSoldOutColumnError(error)) {
      throw error;
    }

    data = await runProductQuery(
      supabase
        .from('products')
        .select(
          isMissingFeaturedColumnError(error)
            ? PRODUCT_COLUMNS_BASE
            : PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED
        )
        .order('created_at', { ascending: false })
    );
  }

  return (data ?? [])
    .map((row) => normalizeProduct(row as ProductRow))
    .filter((product) => product.is_active);
}

export async function getFeaturedProducts(limit = 4) {
  const fallback = getSupabaseFallback<Product[]>([]);
  if (fallback !== undefined) {
    return fallback;
  }

  const supabase = getSupabaseClient();
  let data;

  try {
    data = await runProductQuery(
      supabase
        .from('products')
        .select(PRODUCT_COLUMNS_WITH_FEATURED)
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(limit)
    );
  } catch (error) {
    if (!isMissingFeaturedColumnError(error) && !isMissingSoldOutColumnError(error)) {
      throw error;
    }

    data = await runProductQuery(
      supabase
        .from('products')
        .select(
          isMissingFeaturedColumnError(error)
            ? PRODUCT_COLUMNS_BASE
            : PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED
        )
        .order('created_at', { ascending: false })
        .limit(limit)
    );
  }

  return (data ?? [])
    .map((row) => normalizeProduct(row as ProductRow))
    .filter((product) => product.is_active);
}

export async function getProductsByGender(gender: Gender) {
  const fallback = getSupabaseFallback<Product[]>([]);
  if (fallback !== undefined) {
    return fallback;
  }

  const supabase = getSupabaseClient();
  let data;

  try {
    data = await runProductQuery(
      supabase
        .from('products')
        .select(PRODUCT_COLUMNS_WITH_FEATURED)
        .eq('gender', gender)
        .order('created_at', { ascending: false })
    );
  } catch (error) {
    if (!isMissingFeaturedColumnError(error) && !isMissingSoldOutColumnError(error)) {
      throw error;
    }

    data = await runProductQuery(
      supabase
        .from('products')
        .select(
          isMissingFeaturedColumnError(error)
            ? PRODUCT_COLUMNS_BASE
            : PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED
        )
        .eq('gender', gender)
        .order('created_at', { ascending: false })
    );
  }

  return (data ?? [])
    .map((row) => normalizeProduct(row as ProductRow))
    .filter((product) => product.is_active);
}

export async function getProductById(id: string) {
  const fallback = getSupabaseFallback<Product | null>(null);
  if (fallback !== undefined) {
    return fallback;
  }

  const supabase = getSupabaseClient();
  let data;

  try {
    data = await runProductQuery(
      supabase.from('products').select(PRODUCT_COLUMNS_WITH_FEATURED).eq('id', id).maybeSingle()
    );
  } catch (error) {
    if (!isMissingFeaturedColumnError(error) && !isMissingSoldOutColumnError(error)) {
      throw error;
    }

    data = await runProductQuery(
      supabase
        .from('products')
        .select(
          isMissingFeaturedColumnError(error)
            ? PRODUCT_COLUMNS_BASE
            : PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED
        )
        .eq('id', id)
        .maybeSingle()
    );
  }

  if (!data) {
    return null;
  }

  const product = normalizeProduct(data as ProductRow);
  return product.is_active ? product : null;
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const fallback = getSupabaseFallback<Product[]>([]);
  if (fallback !== undefined) {
    return fallback;
  }

  const supabase = getSupabaseClient();
  let data;

  try {
    data = await runProductQuery(
      supabase
        .from('products')
        .select(PRODUCT_COLUMNS_WITH_FEATURED)
        .eq('category', product.category)
        .neq('id', product.id)
        .order('created_at', { ascending: false })
        .limit(limit)
    );
  } catch (error) {
    if (!isMissingFeaturedColumnError(error) && !isMissingSoldOutColumnError(error)) {
      throw error;
    }

    data = await runProductQuery(
      supabase
        .from('products')
        .select(
          isMissingFeaturedColumnError(error)
            ? PRODUCT_COLUMNS_BASE
            : PRODUCT_COLUMNS_WITHOUT_SOLD_OUT_AND_FEATURED
        )
        .eq('category', product.category)
        .neq('id', product.id)
        .order('created_at', { ascending: false })
        .limit(limit)
    );
  }

  return (data ?? [])
    .map((row) => normalizeProduct(row as ProductRow))
    .filter((item) => item.is_active);
}

export function getGenderLabel(gender: Gender, language: Language) {
  return genderLabels[gender][language];
}

export function getCategoryLabel(category: string, language: Language) {
  const normalizedCategory = category.trim().toLowerCase();
  const mappedLabel = categoryLabels[normalizedCategory];

  if (mappedLabel) {
    return mappedLabel[language];
  }

  return category
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
}

export function formatPrice(price: number, language: Language) {
  const locale = language === 'id' ? 'id-ID' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function getPrimaryImage(product: Product) {
  return product.images[0] || '/placeholder.svg';
}

export function getProductSpecificationEntries(product: Product) {
  if (!product.specifications) {
    return [];
  }

  if (typeof product.specifications === 'string') {
    return [
      {
        key: 'details',
        value: product.specifications,
      },
    ];
  }

  return Object.entries(product.specifications).map(([key, value]) => ({
    key,
    value,
  }));
}
