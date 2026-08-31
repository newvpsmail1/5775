export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  code: string;
  carModel: string;
  warranty: string;
  isSpecial?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  count: number;
  image: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  category: string;
}
