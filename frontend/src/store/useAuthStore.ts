import { create } from 'zustand';
import type { User, AuthResponse } from '../types';
import { api } from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (emailOrUsername: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchCurrentUser: () => Promise<void>;
  updateUser: (updatedUser: Partial<User>) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: JSON.parse(localStorage.getItem('cyberstrike_user') || 'null'),
  token: localStorage.getItem('cyberstrike_token') || null,
  isLoading: false,
  error: null,

  login: async (emailOrUsername, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post<AuthResponse>('/auth/login', { emailOrUsername, password });
      const { token, ...userData } = res.data;
      const fullUser: User = { ...userData, status: 'ACTIVE' };

      localStorage.setItem('cyberstrike_token', token);
      localStorage.setItem('cyberstrike_user', JSON.stringify(fullUser));

      set({ token, user: fullUser, isLoading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Login failed. Please verify your credentials.';
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  register: async (username, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.post<AuthResponse>('/auth/register', { username, email, password });
      const { token, ...userData } = res.data;
      const fullUser: User = { ...userData, status: 'ACTIVE' };

      localStorage.setItem('cyberstrike_token', token);
      localStorage.setItem('cyberstrike_user', JSON.stringify(fullUser));

      set({ token, user: fullUser, isLoading: false });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Registration failed. Email or username may already be in use.';
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  logout: () => {
    localStorage.removeItem('cyberstrike_token');
    localStorage.removeItem('cyberstrike_user');
    set({ user: null, token: null, error: null });
  },

  fetchCurrentUser: async () => {
    if (!get().token) return;
    try {
      const res = await api.get<User>('/users/me');
      set({ user: res.data });
      localStorage.setItem('cyberstrike_user', JSON.stringify(res.data));
    } catch {
      get().logout();
    }
  },

  updateUser: (updatedUser) => {
    const current = get().user;
    if (current) {
      const newUser = { ...current, ...updatedUser };
      set({ user: newUser });
      localStorage.setItem('cyberstrike_user', JSON.stringify(newUser));
    }
  },

  clearError: () => set({ error: null }),
}));
