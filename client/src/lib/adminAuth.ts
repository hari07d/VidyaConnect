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
  checkAuthStatus: () => Promise<boolean>;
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
      checkAuthStatus: async () => {
        try {
          const res = await apiRequest("GET", "/api/auth/status");
          const status = await res.json();
          
          console.log("Server auth status:", status);
          
          // Update local state based on server status
          if (status.isAuthenticated && status.userInfo) {
            set({ isAuthenticated: true, username: status.userInfo.username });
            return true;
          } else {
            set({ isAuthenticated: false, username: null });
            return false;
          }
        } catch (error) {
          console.error("Auth status check failed:", error);
          set({ isAuthenticated: false, username: null });
          return false;
        }
      },
    }),
    {
      name: "admin-auth",
    }
  )
);

// Higher-order component for admin route protection with automatic session recovery
export function withAdminAuth<P extends object>(
  Component: ComponentType<P>
): ComponentType<P & { params?: Record<string, string> }> {
  return function ProtectedRoute(props: P & { params?: Record<string, string> }) {
    const { isAuthenticated, checkAuthStatus } = useAdminAuth();
    const [, setLocation] = useLocation();
    const [checking, setChecking] = React.useState(true);

    useEffect(() => {
      const verifyAuth = async () => {
        try {
          console.log("🔄 Checking authentication status...");
          const isValid = await checkAuthStatus();
          
          if (!isValid) {
            console.log("❌ Authentication invalid, redirecting to login");
            setLocation("/admin/login");
          } else {
            console.log("✅ Authentication valid, proceeding");
          }
        } catch (error) {
          console.error("🔥 Auth check failed:", error);
          setLocation("/admin/login");
        } finally {
          setChecking(false);
        }
      };

      if (!isAuthenticated) {
        verifyAuth();
      } else {
        setChecking(false);
      }
    }, [isAuthenticated, checkAuthStatus, setLocation]);

    // Show loading while checking authentication
    if (checking) {
      return React.createElement('div', { 
        style: { 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100vh',
          fontSize: '18px',
          color: '#333'
        } 
      }, '🔐 Verifying authentication...');
    }

    if (!isAuthenticated) {
      return null;
    }

    return React.createElement(Component, props);
  };
}