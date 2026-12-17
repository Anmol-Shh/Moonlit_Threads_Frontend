import { create } from "zustand";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const useCartStore = create((set) => ({
  cart: [],
  isLoading: false,

  fetchCart: async (userId) => {
    if (!userId) {
      set({ cart: [] });
      return;
    }
    set({ isLoading: true });
    try {
      const res = await axios.get(`${BASE_URL}/cart/${userId}`);
      set({ cart: Array.isArray(res.data?.items) ? res.data.items : [], isLoading: false });
    } catch (error) {
      console.error("Error fetching cart:", error);
      set({ isLoading: false });
    }
  },

  addToCart: async (payload) => {
    const res = await axios.post(`${BASE_URL}/api/cart`, payload);
    const updatedItems = Array.isArray(res.data?.cart?.items) ? res.data.cart.items : [];
    set({ cart: updatedItems });
    return res.data;
  },

  updateQuantity: async (userId, productId, size, quantity) => {
    if (!userId || quantity < 1) return;
    const res = await axios.put(`${BASE_URL}/cart/${userId}/${productId}`, {
      quantity,
      size,
    });
    const updatedItems = Array.isArray(res.data?.cart?.items) ? res.data.cart.items : [];
    set({ cart: updatedItems });
  },

  removeFromCart: async (userId, productId, size) => {
    if (!userId) return;
    const query = size ? `?size=${encodeURIComponent(size)}` : "";
    const res = await axios.delete(`${BASE_URL}/cart/${userId}/${productId}${query}`);
    const updatedItems = Array.isArray(res.data?.cart?.items) ? res.data.cart.items : [];
    set({ cart: updatedItems });
  },

  clearCart: async (userId) => {
    if (!userId) {
      set({ cart: [] });
      return;
    }
    await axios.delete(`${BASE_URL}/cart/clear/${userId}`);
    set({ cart: [] });
  },

  resetCart: () => set({ cart: [] }),
}));
