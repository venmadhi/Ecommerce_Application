import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CartItem } from '../types';
import { useAuth } from './AuthContext';
import {
  collection, doc, onSnapshot,
  setDoc, deleteDoc, updateDoc, increment
} from 'firebase/firestore';
import { db } from '../services/firebase';

const GUEST_CART_KEY = 'lumina_guest_cart';

interface CartContextType {
  cart: CartItem[];
  addToCart: (productId: string, qty: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQty: (productId: string, delta: number) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/* ─── helpers for guest (localStorage) cart ─────────────────────────── */
const readGuestCart = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]');
  } catch {
    return [];
  }
};
const saveGuestCart = (items: CartItem[]) =>
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // KEY FIX: use firebaseUser (Firebase Auth) not user (Firestore AppUser).
  // user (AppUser) is null when the Firestore document doesn't exist yet,
  // even if the person is authenticated — causing addToCart to silently fail.
  const { firebaseUser, loading: authLoading } = useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  /* ── Subscribe to Firestore cart (logged-in) or localStorage (guest) ── */
  useEffect(() => {
    if (authLoading) return;

    if (!firebaseUser) {
      // Guest mode — use localStorage
      setCart(readGuestCart());
      setLoading(false);
      return;
    }

    // Authenticated — subscribe to Firestore realtime
    const cartRef = collection(db, 'users', firebaseUser.uid, 'cart');
    const unsubscribe = onSnapshot(
      cartRef,
      (snapshot) => {
        const items: CartItem[] = snapshot.docs.map(
          (d) => ({ ...d.data(), productId: d.id } as CartItem)
        );
        setCart(items);
        setLoading(false);
      },
      (err) => {
        console.error('Cart snapshot error:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [firebaseUser, authLoading]);

  /* ── addToCart ─────────────────────────────────────────────────────── */
  const addToCart = useCallback(
    async (productId: string, qty: number) => {
      if (!firebaseUser) {
        // Guest — update localStorage
        const current = readGuestCart();
        const idx = current.findIndex((i) => i.productId === productId);
        if (idx >= 0) {
          current[idx].qty += qty;
        } else {
          current.push({ productId, qty, addedAt: new Date().toISOString() });
        }
        saveGuestCart(current);
        setCart([...current]);
        return;
      }

      const itemRef = doc(db, 'users', firebaseUser.uid, 'cart', productId);
      const existing = cart.find((i) => i.productId === productId);
      if (existing) {
        await updateDoc(itemRef, { qty: increment(qty) });
      } else {
        await setDoc(itemRef, { productId, qty, addedAt: new Date() });
      }
    },
    [firebaseUser, cart]
  );

  /* ── removeFromCart ────────────────────────────────────────────────── */
  const removeFromCart = useCallback(
    async (productId: string) => {
      if (!firebaseUser) {
        const updated = readGuestCart().filter((i) => i.productId !== productId);
        saveGuestCart(updated);
        setCart(updated);
        return;
      }
      await deleteDoc(doc(db, 'users', firebaseUser.uid, 'cart', productId));
    },
    [firebaseUser]
  );

  /* ── updateQty ─────────────────────────────────────────────────────── */
  const updateQty = useCallback(
    async (productId: string, delta: number) => {
      const existing = cart.find((i) => i.productId === productId);
      if (!existing) return;
      const newQty = existing.qty + delta;

      if (!firebaseUser) {
        const current = readGuestCart();
        const idx = current.findIndex((i) => i.productId === productId);
        if (idx < 0) return;
        if (newQty <= 0) {
          current.splice(idx, 1);
        } else {
          current[idx].qty = newQty;
        }
        saveGuestCart(current);
        setCart([...current]);
        return;
      }

      const itemRef = doc(db, 'users', firebaseUser.uid, 'cart', productId);
      if (newQty <= 0) {
        await deleteDoc(itemRef);
      } else {
        await updateDoc(itemRef, { qty: newQty });
      }
    },
    [firebaseUser, cart]
  );

  /* ── clearCart ─────────────────────────────────────────────────────── */
  const clearCart = useCallback(async () => {
    if (!firebaseUser) {
      saveGuestCart([]);
      setCart([]);
      return;
    }
    await Promise.all(
      cart.map((i) =>
        deleteDoc(doc(db, 'users', firebaseUser.uid, 'cart', i.productId))
      )
    );
  }, [firebaseUser, cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
