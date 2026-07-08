export interface Variant {
  id: string;
  name: string; // e.g., 'Size', 'Color'
  options: string[]; // e.g., ['Small', 'Large'], ['Cream', 'Sage']
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  variants: Variant[];
  featured?: boolean;
}

export interface CartItem extends Product {
  selectedVariants: Record<string, string>;
  quantity: number;
}

export type Category = {
  id: string;
  name: string;
  slug: string;
};
