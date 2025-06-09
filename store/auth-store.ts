import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "@/types";
import { mockUsers } from "@/mocks/users";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email, password) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Find user in mock data (in a real app, this would be an API call)
        const user = mockUsers.find(u => u.email === email);
        
        if (user) {
          set({ user, isAuthenticated: true, isLoading: false });
          return true;
        } else {
          set({ isLoading: false });
          return false;
        }
      },
      
      signup: async (name, email, password) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if user already exists
        const existingUser = mockUsers.find(u => u.email === email);
        
        if (existingUser) {
          set({ isLoading: false });
          return false;
        }
        
        // Create new user (in a real app, this would be an API call)
        const newUser: User = {
          id: `u${mockUsers.length + 1}`,
          name,
          email,
          avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
          joinedDate: new Date().toISOString()
        };
        
        set({ user: newUser, isAuthenticated: true, isLoading: false });
        return true;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: "loftlet-auth-storage",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);