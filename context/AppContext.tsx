
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { User, Product, Category, Order, Notification, AdminNotice, SiteConfig, UserRole, OrderStatus } from '../types';
import { SAMPLE_CATEGORIES, INITIAL_PRODUCTS } from '../constants';

interface AppContextType {
  user: User | null;
  role: UserRole;
  products: Product[];
  categories: Category[];
  orders: Order[];
  notifications: Notification[];
  notices: AdminNotice[];
  siteConfig: SiteConfig;
  setRole: (role: UserRole) => void;
  setUser: (user: User | null) => void;
  updateProducts: (products: Product[]) => void;
  updateCategories: (categories: Category[]) => void;
  updateNotices: (notices: AdminNotice[]) => void;
  updateSiteConfig: (config: SiteConfig) => void;
  placeOrder: (productId: string, quantity: number) => void;
  markNotificationsAsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('USER');
  const [user, setUser] = useState<User | null>(null);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(SAMPLE_CATEGORIES);
  const [orders, setOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [notices, setNotices] = useState<AdminNotice[]>([
    { id: 'n1', content: 'Welcome to Account Store One! Premium Social & Ad Accounts available now.', createdAt: new Date().toISOString(), active: true },
    { id: 'n2', content: 'New Verified Business Managers (BM) added to inventory!', createdAt: new Date().toISOString(), active: true }
  ]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>({
    primaryColor: '#ff4d4d',
    storeName: 'Account Store One',
    heroText: 'Professional social accounts, advertising assets and verification services with instant fulfillment.',
    showSupport: true,
    defaultDarkMode: true
  });

  const placeOrder = (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock < quantity || !user) return;

    const newOrder: Order = {
      id: `ord-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      productId: product.id,
      productName: product.name,
      productImage: product.image,
      quantity,
      totalPrice: product.price * quantity,
      status: OrderStatus.PROCESSING,
      createdAt: new Date().toISOString(),
    };

    setOrders([newOrder, ...orders]);
    
    // Decrease stock
    const updatedProducts = products.map(p => 
      p.id === productId ? { ...p, stock: p.stock - quantity } : p
    );
    setProducts(updatedProducts);

    // Deduct balance
    setUser({ ...user, balance: user.balance - newOrder.totalPrice });

    // Notification
    const adminNotif: Notification = {
      id: Math.random().toString(),
      userId: 'admin',
      title: 'New Order Received',
      message: `A new order for ${product.name} has been placed.`,
      type: 'ORDER',
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications([adminNotif, ...notifications]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const value = useMemo(() => ({
    user, role, products, categories, orders, notifications, notices, siteConfig,
    setRole, setUser, updateProducts: setProducts, updateCategories: setCategories,
    updateNotices: setNotices, updateSiteConfig: setSiteConfig, placeOrder, markNotificationsAsRead
  }), [user, role, products, categories, orders, notifications, notices, siteConfig]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
