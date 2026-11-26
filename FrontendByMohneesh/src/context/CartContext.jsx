import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import { apiRequest } from '../services/api';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart([]);
      setCartCount(0);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await apiRequest('/cart', 'GET', null, true);
      const products = data.products || data || [];
      setCart(products);
      setCartCount(products.reduce((acc, item) => acc + item.quantity, 0));
    } catch (err) {
      console.error('Fetch cart failed', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const updateQty = async (id, newQty) => {
    if (newQty < 1) return;
    setCart((prev) => {
      const updated = prev.map((item) =>
        item._id === id ? { ...item, quantity: newQty } : item
      );
      setCartCount(updated.reduce((acc, item) => acc + item.quantity, 0));
      return updated;
    });

    try {
      await apiRequest(`/cart/update/${id}`, 'PUT', { quantity: newQty }, true);
    } catch {
      fetchCart();
    }
  };

  const removeItem = async (id) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item._id !== id);
      setCartCount(updated.reduce((acc, item) => acc + item.quantity, 0));
      return updated;
    });

    try {
      await apiRequest(`/cart/remove/${id}`, 'DELETE', null, true);
    } catch {
      fetchCart();
    }
  };

  const addToCart = async (productId, quantity = 1, size = 'Standard') => {
    try {
      await apiRequest('/cart/add', 'POST', { productId, quantity, size }, true);
      await fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, cartCount, loading, fetchCart, updateQty, removeItem, addToCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
