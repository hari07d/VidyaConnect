import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiRequest } from "./queryClient";
import React, { type ComponentType } from "react";
import { useEffect } from "react";
import { useLocation } from "wouter";

interface AdminAuthState {
  isAuthenticated: boolean;
  username: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAdminAuth = create<AdminAuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      username: null,
      login: async (username: string, password: string) => {
        try {
          const res = await apiRequest("POST", "/api/admin/login", { username, password });
          const data = await res.json();
          
          console.log("Login response:", data);
          
          // Handle both response formats: direct user object or wrapped response
          const userObj = data.admin || data;
          if (!userObj || !userObj.username) {
            console.error("Invalid server response:", data);
            throw new Error("Invalid response from server");
          }
          
          set({ isAuthenticated: true, username: userObj.username });
        } catch (error) {
          console.error("Login error:", error);
          throw error;
        }
      },
      logout: async () => {
        try {
          await apiRequest("POST", "/api/admin/logout");
          set({ isAuthenticated: false, username: null });
        } catch (error) {
          console.error("Logout failed:", error);
          // Still clear the state even if the API call fails
          set({ isAuthenticated: false, username: null });
        }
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
): ComponentType<P & { params?: Record<string, string> }> {
  return function ProtectedRoute(props: P & { params?: Record<string, string> }) {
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