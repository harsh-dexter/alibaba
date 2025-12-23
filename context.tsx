
import React, { createContext, useContext, useState } from 'react';
import { UserRole, Product, CartItem } from './types';
import { MOCK_PRODUCTS } from './mockData';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  vendorProducts: Product[];
  addVendorProduct: (product: Product) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole>('RETAILER');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [vendorProducts, setVendorProducts] = useState<Product[]>(
    MOCK_PRODUCTS.filter(p => p.vendorId === 'v1')
  );

  const login = (r: UserRole) => {
    setRole(r);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCart([]);
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const exists = prev.find(item => item.productId === product.id);
      if (exists) return prev.map(item => item.productId === product.id ? { ...item, quantity } : item);
      return [...prev, { 
        productId: product.id, 
        name: product.name, 
        image: product.image, 
        quantity, 
        vendorId: product.vendorId, 
        vendorName: product.vendorName 
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQty = (productId: string, qty: number) => {
    setCart(prev => prev.map(item => item.productId === productId ? { ...item, quantity: Math.max(1, qty) } : item));
  };

  const clearCart = () => setCart([]);

  const addVendorProduct = (product: Product) => {
    setVendorProducts(prev => [product, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      role, setRole, isAuthenticated, login, logout, cart, 
      addToCart, removeFromCart, updateCartQty, clearCart, 
      vendorProducts, addVendorProduct 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
