import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useRole } from '../context/RoleContext';
import { PRODUCTS } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import './CartPage.css';

const CartPage: React.FC = () => {
  const { can } = useRole();
  if (!can('cart')) return <AccessDenied path="/cart" />;

  const { cart, removeFromCart, updateQty, clearCart } = useCart();

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const shipping = subtotal > 0 ? (subtotal >= 500 ? 0 : 9.99) : 0;

  if (cart.length === 0) {
    return (
      <div className="cart-empty animate-in">
        <span className="cart-empty-icon">🛒</span>
        <h2>Your cart is empty</h2>
        <p>Add some products from the Browse page.</p>
        <Link to="/browse" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="cart-page animate-in">
      <div className="page-header">
        <h1 className="page-title">🛒 Shopping Cart</h1>
        <p className="page-sub">{cart.reduce((s, i) => s + i.qty, 0)} items in your cart</p>
      </div>

      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {cart.map((item) => {
            const p = PRODUCTS.find((x) => x.id === item.productId);
            if (!p) return null;
            return (
              <div key={item.productId} className="cart-item card">
                <div className="cart-item-thumb" style={{ background: p.cardColor }}>
                  {p.emoji}
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-name">{p.name}</p>
                  <p className="cart-item-price">${p.price} each</p>
                </div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(p.id, -1)}>−</button>
                  <span className="qty-val">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(p.id, 1)}>+</button>
                </div>
                <p className="cart-item-total">${(p.price * item.qty).toFixed(2)}</p>
                <button className="remove-btn" onClick={() => removeFromCart(p.id)}>🗑</button>
              </div>
            );
          })}
          <button className="btn btn-ghost btn-sm clear-btn" onClick={clearCart}>🗑 Clear entire cart</button>
        </div>

        {/* Summary */}
        <div className="order-summary card">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span style={{color:'#4ade80',fontWeight:700}}>FREE</span> : `$${shipping.toFixed(2)}`}</span></div>
          {shipping > 0 && <p className="free-hint">Add ${(500 - subtotal).toFixed(2)} more for free shipping!</p>}
          <div className="summary-divider" />
          <div className="summary-row summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
          <button className="btn btn-primary checkout-btn">🛍 Proceed to Checkout</button>
          <Link to="/browse" className="continue-link">← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
