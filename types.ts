
export enum LoyaltyLevel {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  weight: number;
  stock: number;
  description: string;
  imageURL: string;
  featured: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Customer {
  uid: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  loyaltyLevel: LoyaltyLevel;
  lifetimeValue: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  timestamp: number;
  trackingNumber?: string;
}

export interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  salesData: { date: string; amount: number }[];
}
