import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

// Mirror of mock product data — in a real app this comes from Firestore
const PRODUCT_MAP: Record<string, { name: string; price: number; image: string }> = {
  '1': {
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
  },
  '2': {
    name: 'Minimalist Smartwatch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
  },
  '3': {
    name: 'Mechanical Keyboard',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400',
  },
};

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQty, clearCart, loading } = useCart();
  const { firebaseUser } = useAuth();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => {
    const product = PRODUCT_MAP[item.productId];
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const shipping = subtotal > 0 ? (subtotal >= 500 ? 0 : 9.99) : 0;
  const total = subtotal + shipping;

  if (loading) {
    return (
      <div className="cart-page">
        <div className="cart-loading">
          <div className="spinner" />
          <p>Loading cart…</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <ShoppingCart size={72} className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      {/* Header */}
      <div className="cart-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Continue Shopping
        </button>
        <h1 className="cart-title">
          <ShoppingCart size={28} /> Shopping Cart
          <span className="cart-count">{cart.reduce((s, i) => s + i.qty, 0)} items</span>
        </h1>
      </div>

      <div className="cart-layout">
        {/* Items list */}
        <div className="cart-items">
          {cart.map((item) => {
            const product = PRODUCT_MAP[item.productId];
            if (!product) return null;
            return (
              <div key={item.productId} className="cart-item glass-panel">
                <img
                  src={product.image}
                  alt={product.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{product.name}</h3>
                  <p className="cart-item-price">${product.price.toFixed(2)} each</p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button
                      id={`decrease-${item.productId}`}
                      className="qty-btn"
                      onClick={() => updateQty(item.productId, -1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.qty}</span>
                    <button
                      id={`increase-${item.productId}`}
                      className="qty-btn"
                      onClick={() => updateQty(item.productId, 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="cart-item-subtotal">
                    ${(product.price * item.qty).toFixed(2)}
                  </p>
                  <button
                    id={`remove-${item.productId}`}
                    className="remove-btn"
                    onClick={() => removeFromCart(item.productId)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}

          <button className="clear-cart-btn" onClick={clearCart}>
            <Trash2 size={15} /> Clear entire cart
          </button>
        </div>

        {/* Order summary */}
        <aside className="cart-summary glass-panel">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free-tag">FREE</span> : `$${shipping.toFixed(2)}`}</span>
          </div>
          {shipping > 0 && (
            <p className="free-shipping-note">
              Add ${(500 - subtotal).toFixed(2)} more for free shipping!
            </p>
          )}
          <div className="summary-divider" />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {!firebaseUser ? (
            <div className="checkout-login-prompt">
              <p>Please sign in to checkout</p>
              <Link to="/login" id="checkout-login-btn" className="btn-primary checkout-btn">
                Sign In to Checkout
              </Link>
            </div>
          ) : (
            <button id="checkout-btn" className="btn-primary checkout-btn">
              <ShoppingBag size={18} /> Proceed to Checkout
            </button>
          )}

          <Link to="/" className="continue-link">← Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
