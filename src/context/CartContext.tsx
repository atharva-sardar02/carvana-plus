import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Vehicle } from '@/types';
import { useAuth } from '@/hooks/useAuth';

interface CartItem {
  vehicle: Vehicle;
  addedAt: Date;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (vehicle: Vehicle) => void;
  removeFromCart: (vehicleId: string) => void;
  clearCart: () => void;
  isInCart: (vehicleId: string) => boolean;
  itemCount: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setItems(parsed.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt),
        })));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  // Clear cart when user logs out
  useEffect(() => {
    if (!user) {
      // Don't clear immediately - keep cart for guest users
      // Only clear if explicitly logged out
    }
  }, [user]);

  const addToCart = (vehicle: Vehicle) => {
    if (!isInCart(vehicle.id)) {
      setItems((prev) => [...prev, { vehicle, addedAt: new Date() }]);
    }
  };

  const removeFromCart = (vehicleId: string) => {
    setItems((prev) => prev.filter((item) => item.vehicle.id !== vehicleId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (vehicleId: string) => {
    return items.some((item) => item.vehicle.id === vehicleId);
  };

  const itemCount = items.length;

  const total = items.reduce((sum, item) => sum + item.vehicle.price, 0);

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    itemCount,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};


