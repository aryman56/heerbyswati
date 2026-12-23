export type Category =
  | 'Ethnic Wear'
  | 'Festive Wear'
  | 'Party Wear'
  | 'Designer Collection';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  videos?: string[];
  colorImages?: Record<string, string>;
  sizes: string[];
  colors: string[];
  featured: boolean;
  isNewArrival: boolean;
  available: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  categoryFilter: Category;
}
