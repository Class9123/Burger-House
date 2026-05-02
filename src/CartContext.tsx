import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';
import {
  CartItem,
  MenuItem,
  UserDetails
} from './types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  userDetails: UserDetails;
  updateUserDetails: (details: Partial < UserDetails >) => void;
}

const CartContext = createContext < CartContextType | undefined > (undefined);

export const CartProvider: React.FC < {
  children: React.ReactNode
} > = ({
    children
  }) => {
  const [cart,
    setCart] = useState < CartItem[] > (() => {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved): [];
    });

  const [userDetails,
    setUserDetails] = useState < UserDetails > (() => {
      const saved = localStorage.getItem('userDetails');
      return saved ? JSON.parse(saved): {
        name: '', address: '', note: ''
      };
    });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('userDetails', JSON.stringify(userDetails));
  }, [userDetails]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? {
            ...i, quantity: i.quantity + 1
          }: i
        );
      }
      return [...prev,
        {
          ...item,
          quantity: 1
        }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string,
    delta: number) => {
    setCart((prev) =>
      prev
      .map((i) => (i.id === id ? {
        ...i, quantity: Math.max(0, i.quantity + delta)
      }: i))
      .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const updateUserDetails = (details: Partial < UserDetails >) => {
    setUserDetails(prev => ({
      ...prev, ...details
    }));
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity,
    0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity,
    0);

  return (
    <CartContext.Provider
      value={ {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        userDetails,
        updateUserDetails,
      }}
      >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};