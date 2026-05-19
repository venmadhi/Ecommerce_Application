export type AppRole = 'guest' | 'customer' | 'manager' | 'admin';

export interface Permissions {
  browse:    boolean;
  cart:      boolean;
  orders:    boolean;
  inventory: boolean;
  users:     boolean;
  reports:   boolean;
  settings:  boolean;
  ai:        boolean;
}

export const ROLE_PERMISSIONS: Record<AppRole, Permissions> = {
  guest:    { browse: true,  cart: false, orders: false, inventory: false, users: false, reports: false, settings: false, ai: false },
  customer: { browse: true,  cart: true,  orders: true,  inventory: false, users: false, reports: false, settings: false, ai: false },
  manager:  { browse: true,  cart: true,  orders: true,  inventory: true,  users: false, reports: true,  settings: false, ai: true  },
  admin:    { browse: true,  cart: true,  orders: true,  inventory: true,  users: true,  reports: true,  settings: true,  ai: true  },
};

export const ROLE_LABELS: Record<AppRole, string> = {
  guest:    'Guest',
  customer: 'Customer',
  manager:  'Manager',
  admin:    'Admin',
};

export const ROLE_DESCRIPTIONS: Record<AppRole, string> = {
  guest:    'Browse products and view public content only.',
  customer: 'Browse products, manage your cart, and track your orders.',
  manager:  'Full store operations: inventory, all orders, reports, and AI assistant.',
  admin:    'Unrestricted access — everything including user management and settings.',
};

/* ── Firebase / App types ─────────────────────────────── */
export type FirestoreRole = 'admin' | 'user';

export interface Address {
  street: string; city: string; state: string;
  zipCode: string; country: string;
}

export interface User {
  uid: string; email: string; displayName: string;
  role: FirestoreRole; createdAt: any; address?: Address;
}

export interface CartItem { productId: string; qty: number; addedAt: any; }

/* ── Mock data types ──────────────────────────────────── */
export interface Product {
  id: string; name: string; description: string;
  price: number; stock: number; category: string;
  emoji: string; cardColor: string;
  lowStock: number; isActive: boolean;
}

export interface OrderItem { productId: string; qty: number; price: number; }

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string; userId: string; customer: string;
  items: OrderItem[]; total: number;
  status: OrderStatus; createdAt: string;
  email: string;
}

export interface MockUser {
  uid: string; email: string; displayName: string;
  role: AppRole; createdAt: string; orders: number; spent: number;
}

export interface SalePoint { month: string; revenue: number; orders: number; }
export interface TopProduct { name: string; revenue: number; units: number; }
