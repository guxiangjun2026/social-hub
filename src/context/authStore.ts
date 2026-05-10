import { create } from 'zustand';
import { User } from '../data/types';
import { mockUsers } from '../data/mockUsers';

interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: mockUsers[0],
  isAuthenticated: true,
  
  login: (email: string, password: string) => {
    const user = mockUsers.find(u => u.email === email);
    if (user && password.length >= 6) {
      set({ currentUser: user, isAuthenticated: true });
      return true;
    }
    return false;
  },
  
  logout: () => {
    set({ currentUser: null, isAuthenticated: false });
  },
  
  updateProfile: (updates: Partial<User>) => {
    set((state) => ({
      currentUser: state.currentUser 
        ? { ...state.currentUser, ...updates }
        : null
    }));
  }
}));
