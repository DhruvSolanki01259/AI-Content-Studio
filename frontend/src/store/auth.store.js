import { create } from "zustand";
import api from "../api/axios";

const getErrorMessage = (error) =>
  error.response?.data?.message || "Something went wrong";

const useAuthStore = create((set) => ({
  user: null,
  error: null,
  isLoading: false,
  isCheckingAuth: true,

  // Clear Error
  clearError: () => set({ error: null }),

  // Check Auth
  checkAuth: async () => {
    try {
      const res = await api.get("/auth/me");

      set({
        user: res.data.user,
        isCheckingAuth: false,
        error: null,
      });
    } catch (error) {
      set({
        user: null,
        isCheckingAuth: false,
      });
      throw error.message;
    }
  },

  // Signup
  signup: async (formData) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/auth/signup", formData);

      set({
        user: res.data.user,
        isLoading: false,
        error: null,
      });

      return res.data;
    } catch (error) {
      const message = getErrorMessage(error);

      set({
        isLoading: false,
        error: message,
      });

      throw error;
    }
  },

  // Login
  login: async (formData) => {
    set({ isLoading: true, error: null });

    try {
      const res = await api.post("/auth/login", formData);

      // console.log(res.data.user);
      set({
        user: res.data.user,
        isLoading: false,
        error: null,
      });

      return res.data;
    } catch (error) {
      const message = getErrorMessage(error);

      set({
        isLoading: false,
        error: message,
      });

      throw error;
    }
  },

  // Logout
  logout: async () => {
    set({ isLoading: true });

    try {
      await api.post("/auth/logout");

      set({
        user: null,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const message = getErrorMessage(error);

      set({
        isLoading: false,
        error: message,
      });

      throw error;
    }
  },
}));

export default useAuthStore;
