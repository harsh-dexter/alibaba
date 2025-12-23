
export type UserRole = 'RETAILER' | 'VENDOR';

export interface TieredPrice {
  minQuantity: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  tiers: TieredPrice[];
  moq: number;
  vendorId: string;
  vendorName: string;
  image: string;
  description: string;
  specs: Record<string, string>;
  stock: number;
  rating: number;
  reviews: number;
}

export interface Inquiry {
  id: string;
  productId: string;
  productName: string;
  retailerId: string;
  retailerName: string;
  vendorId: string;
  message: string;
  status: 'PENDING' | 'NEGOTIATING' | 'CONCLUDED' | 'REJECTED';
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  retailerId: string;
  retailerName: string;
  vendorId: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  status: 'DRAFT' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  orderDate: string;
  trackingNumber?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  quantity: number;
  vendorId: string;
  vendorName: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  productId: string;
  productName: string;
  lastMessage: string;
  messages: Message[];
}

export interface BusinessProfile {
  name: string;
  taxId: string;
  country: string;
  verified: boolean;
  kycLevel: 'BASIC' | 'SILVER' | 'GOLD';
}
