import React, { useState } from 'react';
import { useRole } from '../context/RoleContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';
import { ROLE_LABELS, ROLE_DESCRIPTIONS } from '../types';
import type { AppRole, Permissions } from '../types';
import AuthModal from '../components/shared/AuthModal';
import './Browse.css';

const PERM_TAGS: { key: keyof Permissions; label: string; color: string }[] = [
  { key: 'browse',    label: 'Browse',    color: '#22c55e' },
  { key: 'cart',      label: 'Cart',      color: '#f97316' },
  { key: 'orders',    label: 'Orders',    color: '#eab308' },
  { key: 'inventory', label: 'Inventory', color: '#a855f7' },
  { key: 'users',     label: 'Users',     color: '#ec4899' },
  { key: 'reports',   label: 'Reports',   color: '#3b82f6' },
  { key: 'settings',  label: 'Settings',  color: '#6b7280' },
  { key: 'ai',        label: 'AI',        color: '#06b6d4' },
];

const ROLE_ICONS: Record<AppRole, string> = {
  guest: '👤', customer: '🛒', manager: '📦', admin: '🛡️',
};

const Browse: React.FC = () => {
  const { role, can, permissions, setRole } = useRole();
  const { addToCart, cart } = useCart();
  const [added, setAdded] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showCustomerAuth, setShowCustomerAuth] = useState(false);

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
  const filtered = PRODUCTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  const handleAdd = async (productId: string) => {
    await addToCart(productId, 1);
    setAdded(productId);
    setTimeout(() => setAdded(null), 1200);
  };

  const inCart = (id: string) => cart.find((i) => i.productId === id)?.qty ?? 0;

  const handleAuthSuccess = (authenticatedRole: AppRole, userDetails: any) => {
    setRole(authenticatedRole);
    localStorage.setItem('luxemart_user_display', userDetails.displayName);
  };

  return (
    <div className="browse-page animate-in">
      {/* Role banner */}
      <div className={`role-banner role-banner-${role}`}>
        <div className="role-banner-left">
          <span className="role-banner-icon">{ROLE_ICONS[role]}</span>
          <div>
            <p className="role-banner-name">
              {role === 'guest' ? 'Guest User' : role === 'customer' ? 'Alex Carter' : role === 'manager' ? 'Sam Rivera' : 'Admin User'}
              {' '}<span className="role-banner-badge">— {ROLE_LABELS[role]}</span>
            </p>
            <p className="role-banner-desc">{ROLE_DESCRIPTIONS[role]}</p>
          </div>
        </div>
        <div className="role-banner-perms">
          {PERM_TAGS.map((t) => (
            <span
              key={t.key}
              className={`perm-tag ${permissions[t.key] ? 'perm-allowed' : 'perm-denied'}`}
              style={{ background: `${t.color}22`, color: t.color, borderColor: `${t.color}44` }}
            >
              {permissions[t.key] ? '✓' : '✕'} {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* Header + filters */}
      <div className="browse-header">
        <div className="page-header">
          <h1 className="page-title">Browse Products</h1>
          <p className="page-sub">Explore our curated collection</p>
        </div>
        <div className="browse-filters">
          <input
            className="input browse-search"
            placeholder="🔍 Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Product grid */}
      <div className="product-grid">
        {filtered.map((product) => {
          const qty = inCart(product.id);
          const isLowStock = product.stock <= product.lowStock;
          const isAdded = added === product.id;
          return (
            <div key={product.id} className="product-card">
              <div className="product-card-header" style={{ background: product.cardColor }}>
                <span className="product-emoji">{product.emoji}</span>
                {isLowStock && <span className="low-stock-badge">Low Stock</span>}
              </div>
              <div className="product-card-body">
                <p className="product-category">{product.category.toUpperCase()}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
                <p className={`product-stock ${isLowStock ? 'stock-low' : 'stock-ok'}`}>
                  <span className="stock-dot" /> {isLowStock ? 'Low Stock' : 'In Stock'} ({product.stock})
                </p>
                {can('cart') ? (
                  <button
                    className={`btn product-btn ${isAdded ? 'btn-success' : 'btn-primary'}`}
                    onClick={() => handleAdd(product.id)}
                  >
                    {isAdded ? '✓ Added!' : qty > 0 ? `In Cart (${qty})` : 'Add to Cart'}
                  </button>
                ) : (
                  <button 
                    className="btn product-btn btn-locked"
                    onClick={() => setShowCustomerAuth(true)}
                  >
                    🔒 Sign In
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Auth Modal for customer click flow */}
      <AuthModal
        role="customer"
        isOpen={showCustomerAuth}
        onClose={() => setShowCustomerAuth(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default Browse;
