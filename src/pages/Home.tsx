import React from 'react';
import './Home.css';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

// Mock data for initial UI
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Experience pure silence and premium audio quality.',
    price: 299.99,
    stock: 15,
    category: 'Electronics',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'],
    isActive: true
  },
  {
    id: '2',
    name: 'Minimalist Smartwatch',
    description: 'Track your fitness and stay connected with elegant design.',
    price: 199.99,
    stock: 20,
    category: 'Wearables',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'],
    isActive: true
  },
  {
    id: '3',
    name: 'Mechanical Keyboard',
    description: 'Tactile feedback and custom RGB lighting for professionals.',
    price: 149.99,
    stock: 10,
    category: 'Accessories',
    images: ['https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800'],
    isActive: true
  }
];

const Home: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover Premium Tech</h1>
          <p className="hero-subtitle">Curated gadgets for the modern lifestyle.</p>
          <button className="btn-primary hero-btn">Shop Now</button>
        </div>
      </section>

      <section className="container products-section">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {MOCK_PRODUCTS.map(product => (
            <div key={product.id} className="product-card glass-panel">
              <div className="product-image-wrapper">
                <img src={product.images[0]} alt={product.name} className="product-image" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button 
                  className="btn-primary add-to-cart-btn"
                  onClick={() => addToCart(product.id, 1)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
