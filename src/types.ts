export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Hoodies' | 'T-Shirts' | 'Pants' | 'Sneakers' | 'Accessories';
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  reviews?: {
    rating: number;
    count: number;
  };
  features: string[];
}

export interface CartItem extends Product {
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}
