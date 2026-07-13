import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BasketItem, Product } from '../types';

interface BasketContextType {
  items: BasketItem[];
  addToBasket: (product: Product, quantity?: number, customizations?: string[], size?: 'Regular' | 'Large') => void;
  removeFromBasket: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearBasket: () => void;
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addToBasket = (product: Product, quantity = 1, customizations?: string[], size?: 'Regular' | 'Large') => {
    setItems((prev) => {
      // Check if item with same ID and customizations exists
      const existingItemIndex = prev.findIndex(
        (item) => item.productId === product.id && 
                  JSON.stringify(item.customizations) === JSON.stringify(customizations) &&
                  item.size === size
      );

      if (existingItemIndex > -1) {
        const newItems = [...prev];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }

      return [
        ...prev,
        {
          id: Math.random().toString(36).substr(2, 9),
          productId: product.id,
          product,
          quantity,
          customizations,
          size
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const removeFromBasket = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromBasket(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearBasket = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <BasketContext.Provider
      value={{
        items,
        addToBasket,
        removeFromBasket,
        updateQuantity,
        clearBasket,
        totalItems,
        subtotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false)
      }}
    >
      {children}
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const context = useContext(BasketContext);
  if (context === undefined) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
}
