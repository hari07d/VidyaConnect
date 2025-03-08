import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiRequest } from "./queryClient";
import React, { type ComponentType } from "react";
import { useEffect } from "react";
import { useLocation } from "wouter";

interface AdminAuthState {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAdminAuth = create<AdminAuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: async (username: string, password: string) => {
        try {
          const credentials = btoa(`${username}:${password}`);
          await apiRequest("POST", "/api/admin/login", undefined, {
            headers: { Authorization: `Basic ${credentials}` },
          });
          set({ isAuthenticated: true });
        } catch (error) {
          throw error;
        }
      },
      logout: () => {
        set({ isAuthenticated: false });
      },
    }),
    {
      name: "admin-auth",
    }
  )
);

// Higher-order component for admin route protection
export function withAdminAuth<P extends object>(
  Component: ComponentType<P>
): ComponentType<P> {
  return function ProtectedRoute(props: P) {
    const isAuthenticated = useAdminAuth((state) => state.isAuthenticated);
    const [, setLocation] = useLocation();

    useEffect(() => {
      if (!isAuthenticated) {
        setLocation("/admin/login");
      }
    }, [isAuthenticated, setLocation]);

    if (!isAuthenticated) {
      return null;
    }

    return React.createElement(Component, props);
  };
}