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
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password }),
            credentials: "include"  // Important: This ensures cookies are sent
          });

          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.message || "Login failed");
          }

          if (!data.admin?.username) {
            throw new Error("Invalid response from server");
          }

          set({ isAuthenticated: true, username: data.admin.username });
        } catch (error) {
          console.error("Login error:", error);
          throw error;
        }
      },
      logout: async () => {
        try {
          await fetch("/api/admin/logout", {
            method: "POST",
            credentials: "include"  // Important: This ensures cookies are sent
          });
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