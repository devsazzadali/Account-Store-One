import React from 'react';
import { 
  CreditCard, 
  Gamepad2, 
  Users, 
  CircleDollarSign, 
  Package, 
  ShieldCheck, 
  TrendingUp, 
  Smartphone,
  Layout,
  Trophy,
  Mail,
  Gamepad
} from 'lucide-react';

export const COLORS = {
  primary: '#ff4d4d',
  secondary: '#10B981',
  danger: '#EF4444',
};

export const SAMPLE_CATEGORIES = [
  { id: '1', name: 'Gift Cards', icon: <CreditCard size={32} />, slug: 'gift-cards' },
  { id: '2', name: 'Games', icon: <Gamepad2 size={32} />, slug: 'games' },
  { id: '3', name: 'Game Coaching', icon: <Trophy size={32} />, slug: 'coaching' },
  { id: '4', name: 'GamePal', icon: <Users size={32} />, slug: 'gamepal' },
  { id: '5', name: 'Game Coins', icon: <CircleDollarSign size={24} />, slug: 'coins' },
  { id: '6', name: 'Items', icon: <Package size={24} />, slug: 'items' },
  { id: '7', name: 'Accounts', icon: <ShieldCheck size={24} />, slug: 'accounts' },
  { id: '8', name: 'Boosting', icon: <TrendingUp size={24} />, slug: 'boosting' },
  { id: '9', name: 'Skins', icon: <Layout size={24} />, slug: 'skins' },
  { id: '10', name: 'Telco', icon: <Smartphone size={24} />, slug: 'telco' },
  { id: '11', name: 'Software & Apps', icon: <Mail size={24} />, slug: 'software' },
  { id: '12', name: 'Payment Cards', icon: <CreditCard size={24} />, slug: 'payment-cards' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Aged Facebook Account (2015-2018)',
    description: 'High-quality aged Facebook account with real activity history. Perfect for stable advertising or personal use. Includes full email access.',
    price: 35.00,
    stock: 12,
    categoryId: '7',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=400&h=300',
    rating: 4.9,
    reviewsCount: 88,
    tags: ['Facebook', 'Aged', 'High Quality']
  },
  {
    id: 'p2',
    name: 'Verified Business Manager (BM)',
    description: 'Fully verified Facebook Business Manager with unlimited spending limit. Ready for scaling your ad campaigns immediately.',
    price: 150.00,
    stock: 5,
    categoryId: '11',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=300',
    rating: 5.0,
    reviewsCount: 42,
    tags: ['BM', 'Verified', 'Ads']
  },
  {
    id: 'p3',
    name: 'Instagram Aged Account (PVA)',
    description: 'Phone verified Instagram account with 500+ followers. Aged at least 2 years for maximum trust factor and lower ban risk.',
    price: 25.00,
    stock: 25,
    categoryId: '7',
    image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=400&h=300',
    rating: 4.7,
    reviewsCount: 156,
    tags: ['Instagram', 'PVA', 'Aged']
  },
  {
    id: 'p4',
    name: 'Batch of 10 Gmail PVA Accounts',
    description: 'Freshly created, phone verified Gmail accounts. Perfect for registrations and bulk activities. Each account comes with recovery mail.',
    price: 15.00,
    stock: 100,
    categoryId: '11',
    image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&q=80&w=400&h=300',
    rating: 4.5,
    reviewsCount: 312,
    tags: ['Gmail', 'PVA', 'Bulk']
  }
];