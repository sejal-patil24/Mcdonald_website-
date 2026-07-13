export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  image: string;
  category: string;
  dietary?: string[];
  isNew?: boolean;
  isSpicy?: boolean;
  ingredients?: string[];
  allergens?: string[];
  nutrition?: {
    protein: string;
    carbs: string;
    fat: string;
    salt: string;
  };
}

export interface BasketItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  customizations?: string[];
  size?: 'Regular' | 'Large';
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  image: string;
  expiry: string;
  type: 'app' | 'student' | 'family' | 'delivery' | 'limited';
  savings: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  distance: number;
  isOpen: boolean;
  hours: string;
  features: string[];
  coordinates: { lat: number; lng: number };
}
