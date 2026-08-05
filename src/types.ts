export type CategoryType =
  | 'All'
  | "Women's Collection"
  | "Men's Collection"
  | 'Eastern Wear'
  | 'Western Wear'
  | 'Co-Ord Sets'
  | 'Maxi Dresses'
  | 'Hoodies'
  | 'Tracksuits'
  | 'Accessories'
  | 'Sale';

export type CollectionTab =
  | 'New Arrivals'
  | 'Trending Now'
  | 'Best Sellers'
  | 'Limited Edition'
  | 'Summer Collection'
  | 'Winter Collection'
  | 'Sale'
  | 'Eastern Wear'
  | 'Accessories';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  subCategory?: string;
  price: number;
  originalPrice: number;
  discountPercentage?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  fabric: string;
  description: string;
  details: string[];
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Standard')[];
  colors: { name: string; hex: string }[];
  tags: CollectionTab[];
  inStock: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  city?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  paymentMethod: 'COD' | 'Debit Card' | 'Credit Card' | 'Bank Transfer' | 'Easypaisa' | 'JazzCash';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: 'Order Placed' | 'Processing' | 'Dispatched' | 'Out for Delivery' | 'Delivered';
  createdAt: string;
  trackingNumber: string;
}

export type PolicyType =
  | 'about'
  | 'contact'
  | 'shipping'
  | 'returns'
  | 'exchanges'
  | 'privacy'
  | 'terms'
  | 'sizeGuide'
  | 'trackOrder'
  | 'blog';
