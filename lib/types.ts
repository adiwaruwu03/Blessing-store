export type Gender = 'pria' | 'wanita';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  gender: Gender;
  is_active: boolean;
  is_sold_out: boolean;
  is_featured: boolean;
  images: string[];
  description: string;
  specifications: Record<string, string> | string | null;
  sizes: string[];
  colors: string[];
  created_at: string;
}

export interface ProductImageRow {
  image_url: string;
}

export interface ProductSizeRow {
  size: string;
}

export interface ProductColorRow {
  color: string;
}

export interface ProductSpecificationRow {
  spec_key: string;
  spec_value: string;
}

export interface ProductRow {
  id: string;
  name: string;
  price: number;
  category: string;
  gender: string;
  is_active?: boolean | null;
  is_sold_out?: boolean | null;
  is_featured?: boolean | null;
  description: string | null;
  created_at: string;
  product_images?: ProductImageRow[] | null;
  product_sizes?: ProductSizeRow[] | null;
  product_colors?: ProductColorRow[] | null;
  product_specifications?: ProductSpecificationRow[] | null;
}
