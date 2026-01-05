
export type UserRole = 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  balance: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: string;
  image: string;
  rating: number;
  reviewsCount: number;
  tags: string[];
}

export enum OrderStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  PROCESSING = 'PROCESSING'
}

export interface Order {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
  productName: string;
  productImage: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'ORDER' | 'SYSTEM' | 'ADMIN';
  isRead: boolean;
  createdAt: string;
}

export interface AdminNotice {
  id: string;
  content: string;
  createdAt: string;
  active: boolean;
}

export interface SiteConfig {
  primaryColor: string;
  storeName: string;
  heroText: string;
  showSupport: boolean;
  defaultDarkMode: boolean;
}
