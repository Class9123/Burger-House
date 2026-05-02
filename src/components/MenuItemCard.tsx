import React from 'react';
import {
  motion
} from 'motion/react';
import {
  Plus,
  Minus,
  ShoppingCart
} from 'lucide-react';
import {
  useCart
} from '../CartContext';
import {
  MenuItem
} from '../types';
import {
  formatCurrency
} from '../lib/utils';

interface MenuItemCardProps {
  item: MenuItem;
}

export const MenuItemCard: React.FC < MenuItemCardProps > = ({
  item
}) => {
  const {
    cart,
    updateQuantity,
    addToCart
  } = useCart();
  const cartItem = cart.find((i) => i.id === item.id);

  return (
    <motion.div
      layout
      initial={ { opacity: 0, y: 10 }}
      animate={ { opacity: 1, y: 0 }}
      className="bg-white p-3 rounded-2xl shadow-sm border border-neutral-100 flex gap-4 items-center"
      >
      {item.image && (
        <div className="relative w-20 h-20 flex-shrink-0">
          <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-xl"
          referrerPolicy="no-referrer"
          loading="lazy"
          />
      </div>
    )}

    <div className="flex-grow min-w-0">
      <h3 className="font-semibold text-neutral-800 truncate">{item.name}</h3>
      <p className="text-sm text-neutral-500 line-clamp-1 mb-1">
        {item.description}
      </p>
      <span className="font-bold text-primary">{formatCurrency(item.price)}</span>
    </div>

    <div className="flex-shrink-0">
      {cartItem ? (
        <div className="flex items-center gap-1 bg-neutral-100 rounded-full p-1 border border-neutral-200">
          <button
            onClick={() => updateQuantity(item.id, -1)}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-sm active:scale-90 transition-transform"
            aria-label="Decrease quantity"
            >
            <Minus size={18} />
          </button>
          <span className="font-bold w-6 text-center text-lg">{cartItem.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, 1)}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-primary text-white shadow-sm active:scale-90 transition-transform"
            aria-label="Increase quantity"
            >
            <Plus size={18} />
          </button>
        </div>
      ): (
        <button
          onClick={() => addToCart(item)}
          className="flex items-center justify-center w-12 h-12 bg-neutral-900 text-white rounded-full shadow-lg active:scale-90 transition-transform"
          aria-label="Add to cart"
          >
          <Plus size={24} />
        </button>
      )}
    </div>
  </motion.div>
);
};