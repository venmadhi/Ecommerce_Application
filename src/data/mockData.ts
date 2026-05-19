import type { Product, Order, MockUser, SalePoint, TopProduct } from '../types';

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Wireless Headphones', description: 'Premium noise-cancelling audio.', price: 129, stock: 24, category: 'Electronics', emoji: '🎧', cardColor: '#1a2744', lowStock: 10, isActive: true },
  { id: '2', name: 'Designer Watch',       description: 'Swiss-movement luxury watch.',  price: 489, stock: 7,  category: 'Accessories', emoji: '⌚', cardColor: '#2a1a44', lowStock: 10, isActive: true },
  { id: '3', name: 'Running Shoes',        description: 'Carbon-plate racing shoe.',      price: 98,  stock: 56, category: 'Footwear',    emoji: '👟', cardColor: '#1a3320', lowStock: 10, isActive: true },
  { id: '4', name: 'Camping Backpack',     description: '65L waterproof pack.',           price: 179, stock: 12, category: 'Outdoors',    emoji: '🎒', cardColor: '#3a2a14', lowStock: 10, isActive: true },
  { id: '5', name: 'Leather Handbag',      description: 'Full-grain leather tote.',       price: 345, stock: 8,  category: 'Accessories', emoji: '👜', cardColor: '#143322', lowStock: 10, isActive: true },
  { id: '6', name: 'Sunglasses',           description: 'UV400 polarised lenses.',        price: 65,  stock: 31, category: 'Accessories', emoji: '🕶️', cardColor: '#1a1a3a', lowStock: 10, isActive: true },
  { id: '7', name: 'Smart Speaker',        description: '360° room-filling sound.',       price: 199, stock: 18, category: 'Electronics', emoji: '🔊', cardColor: '#2a1a1a', lowStock: 10, isActive: true },
  { id: '8', name: 'Yoga Mat',             description: '6mm eco-grip surface.',          price: 45,  stock: 42, category: 'Sports',      emoji: '🧘', cardColor: '#1a2a1a', lowStock: 10, isActive: true },
];

export const ORDERS: Order[] = [
  { id: 'ORD-2341', userId: 'u1', customer: 'Alice Johnson',  email: 'alice@example.com', items: [{productId:'1',qty:2,price:129},{productId:'3',qty:1,price:98}],  total: 356,  status: 'delivered',  createdAt: '2025-05-10' },
  { id: 'ORD-2342', userId: 'u2', customer: 'Bob Chen',       email: 'bob@example.com',   items: [{productId:'2',qty:1,price:489}],                                  total: 489,  status: 'shipped',    createdAt: '2025-05-12' },
  { id: 'ORD-2343', userId: 'u1', customer: 'Alice Johnson',  email: 'alice@example.com', items: [{productId:'5',qty:1,price:345},{productId:'6',qty:2,price:65}],  total: 475,  status: 'processing', createdAt: '2025-05-14' },
  { id: 'ORD-2344', userId: 'u3', customer: 'Carol White',    email: 'carol@example.com', items: [{productId:'4',qty:1,price:179}],                                  total: 179,  status: 'pending',    createdAt: '2025-05-15' },
  { id: 'ORD-2345', userId: 'u4', customer: 'David Lee',      email: 'david@example.com', items: [{productId:'7',qty:1,price:199},{productId:'8',qty:2,price:45}],  total: 289,  status: 'delivered',  createdAt: '2025-05-16' },
  { id: 'ORD-2346', userId: 'u5', customer: 'Eva Martinez',   email: 'eva@example.com',   items: [{productId:'1',qty:1,price:129},{productId:'2',qty:1,price:489}],  total: 618,  status: 'shipped',    createdAt: '2025-05-17' },
  { id: 'ORD-2347', userId: 'u2', customer: 'Bob Chen',       email: 'bob@example.com',   items: [{productId:'3',qty:3,price:98}],                                   total: 294,  status: 'cancelled',  createdAt: '2025-05-18' },
  { id: 'ORD-2348', userId: 'u3', customer: 'Carol White',    email: 'carol@example.com', items: [{productId:'6',qty:1,price:65},{productId:'8',qty:1,price:45}],   total: 110,  status: 'processing', createdAt: '2025-05-19' },
];

export const MOCK_USERS: MockUser[] = [
  { uid: 'u1', email: 'alice@example.com',   displayName: 'Alice Johnson', role: 'customer', createdAt: '2025-01-15', orders: 12, spent: 1840 },
  { uid: 'u2', email: 'bob@example.com',     displayName: 'Bob Chen',      role: 'customer', createdAt: '2025-02-03', orders: 7,  spent: 923  },
  { uid: 'u3', email: 'carol@example.com',   displayName: 'Carol White',   role: 'customer', createdAt: '2025-02-28', orders: 3,  spent: 289  },
  { uid: 'u4', email: 'david@example.com',   displayName: 'David Lee',     role: 'manager',  createdAt: '2024-11-10', orders: 5,  spent: 1203 },
  { uid: 'u5', email: 'eva@example.com',     displayName: 'Eva Martinez',  role: 'admin',    createdAt: '2024-09-01', orders: 2,  spent: 618  },
  { uid: 'u6', email: 'frank@example.com',   displayName: 'Frank Moore',   role: 'customer', createdAt: '2025-04-12', orders: 1,  spent: 129  },
];

export const SALES_DATA: SalePoint[] = [
  { month: 'Dec', revenue: 9800,  orders: 41 },
  { month: 'Jan', revenue: 12400, orders: 48 },
  { month: 'Feb', revenue: 10200, orders: 39 },
  { month: 'Mar', revenue: 15600, orders: 62 },
  { month: 'Apr', revenue: 14100, orders: 55 },
  { month: 'May', revenue: 18300, orders: 71 },
];

export const TOP_PRODUCTS: TopProduct[] = [
  { name: 'Designer Watch',       revenue: 9780,  units: 20 },
  { name: 'Wireless Headphones',  revenue: 7740,  units: 60 },
  { name: 'Leather Handbag',      revenue: 6900,  units: 20 },
  { name: 'Smart Speaker',        revenue: 5970,  units: 30 },
  { name: 'Camping Backpack',     revenue: 3580,  units: 20 },
];
