import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  type User as FirebaseUser,
  onAuthStateChanged,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import type { User as AppUser } from '../types';

interface AuthContextType {
  /** Firebase Auth user — always populated when signed in */
  firebaseUser: FirebaseUser | null;
  /** Firestore AppUser document — may be null briefly after signup */
  user: AppUser | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currUser) => {
      setFirebaseUser(currUser);

      if (currUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currUser.uid));
          if (userDoc.exists()) {
            setUser(userDoc.data() as AppUser);
          } else {
            // Firestore doc not yet created (brand-new signup).
            // Construct a minimal AppUser from the Firebase Auth profile
            // so the rest of the app doesn't break.
            setUser({
              uid: currUser.uid,
              email: currUser.email ?? '',
              displayName: currUser.displayName ?? '',
              role: 'user',
              createdAt: null,
            });
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          // Still allow the app to function — use auth-level info
          setUser({
            uid: currUser.uid,
            email: currUser.email ?? '',
            displayName: currUser.displayName ?? '',
            role: 'user',
            createdAt: null,
          });
        }
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
