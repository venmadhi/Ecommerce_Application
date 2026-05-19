import React from 'react';
import { ShoppingCart, User as UserIcon, LogOut, LogIn } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { cart } = useCart();
  const { firebaseUser, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const cartItemCount = cart.reduce((total, item) => total + item.qty, 0);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="navbar glass-panel">
      <div className="container nav-container">
        {/* Brand */}
        <Link to="/" className="brand">
          <span className="brand-icon">✨</span>
          Lumina
        </Link>

        {/* Actions */}
        <div className="nav-actions">
          {!loading && (
            <>
              {firebaseUser ? (
                /* Logged-in state */
                <div className="nav-user">
                  <span className="nav-username" title={firebaseUser.email ?? ''}>
                    <UserIcon size={16} />
                    {firebaseUser.displayName ?? firebaseUser.email?.split('@')[0]}
                  </span>
                  <button
                    id="signout-btn"
                    className="icon-btn signout-btn"
                    onClick={handleSignOut}
                    title="Sign out"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                /* Guest state */
                <Link to="/login" id="login-nav-btn" className="icon-btn login-nav-btn" title="Sign in">
                  <LogIn size={22} />
                  <span className="login-nav-label">Sign In</span>
                </Link>
              )}
            </>
          )}

          {/* Cart */}
          <Link to="/cart" id="cart-nav-btn" className="icon-btn cart-btn" title="Shopping cart">
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
