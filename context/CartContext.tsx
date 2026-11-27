import { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../data/data';

export type CartItem = Product & { size: string; key: string };

type CartValue = {
  items: CartItem[];
  add: (product: Product, size: string) => void;
  remove: (key: string) => void;
  clear: () => void;
  total: number;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (product: Product, size: string) =>
    setItems((prev) => [...prev, { ...product, size, key: String(Date.now() + Math.random()) }]);
  const remove = (key: string) => setItems((prev) => prev.filter((i) => i.key !== key));
  const clear = () => setItems([]);
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
