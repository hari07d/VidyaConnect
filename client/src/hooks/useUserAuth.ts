import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/queryClient';

export interface User {
  id: number;
  email: string;
  name: string;
  mobileNumber?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserLogin {
  identifier: string; // email or phone
  password?: string;
  loginMethod: 'password' | 'otp';
}

export interface UserRegistration {
  email?: string;
  password?: string;
  name: string;
  mobileNumber?: string;
}

export interface OtpRequest {
  identifier: string; // email or phone
  type: 'login' | 'register' | 'reset';
}

export interface OtpVerify {
  identifier: string; // email or phone
  otp: string;
  type: 'login' | 'register' | 'reset';
}

export function useUserAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing authentication on load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // First check server-side session (OAuth or regular session)
        const response = await fetch("/api/user", {
          credentials: "include",
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setIsAuthenticated(true);
          // Sync to localStorage for offline access
          localStorage.setItem("temple_user", JSON.stringify(userData));
        } else {
          // Server says not authenticated, check localStorage as fallback
          const storedUser = localStorage.getItem("temple_user");
          if (storedUser) {
            try {
              const userData = JSON.parse(storedUser);
              setUser(userData);
              setIsAuthenticated(true);
            } catch (error) {
              console.error("Error parsing stored user data:", error);
              localStorage.removeItem("temple_user");
            }
          }
        }
      } catch (error) {
        console.error("Error checking authentication:", error);
        // Fallback to localStorage on network error
        const storedUser = localStorage.getItem("temple_user");
        if (storedUser) {
          try {
            const userData = JSON.parse(storedUser);
            setUser(userData);
            setIsAuthenticated(true);
          } catch (error) {
            console.error("Error parsing stored user data:", error);
            localStorage.removeItem("temple_user");
          }
        }
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  const register = async (userData: UserRegistration): Promise<User> => {
    try {
      const response = await apiRequest('POST', '/api/users/register', userData);

      const newUser = await response.json();
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('temple_user', JSON.stringify(newUser)); // Changed 'seva-user' to 'temple_user'
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const login = async (credentials: UserLogin) => {
    const response = await fetch("/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // Important for session cookies
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Login failed");
    }

    const user = await response.json();
    setUser(user);
    setIsAuthenticated(true);

    // Store user data in localStorage for persistence
    localStorage.setItem("temple_user", JSON.stringify(user));
  };

  const requestOtp = async (otpRequest: OtpRequest): Promise<{ message: string; identifierType: string }> => {
    const response = await fetch("/api/users/request-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(otpRequest),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to request OTP");
    }

    return await response.json();
  };

  const verifyOtp = async (otpVerify: OtpVerify) => {
    const response = await fetch("/api/users/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(otpVerify),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "OTP verification failed");
    }

    const user = await response.json();
    setUser(user);
    setIsAuthenticated(true);

    // Store user data in localStorage for persistence
    localStorage.setItem("temple_user", JSON.stringify(user));
    return user;
  };

  const logout = async () => {
    try {
      await fetch("/api/users/logout", {
        method: "POST",
        credentials: "include"
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("temple_user");
  };

  const getUserProfile = async (userId: number): Promise<User> => {
    try {
      const response = await apiRequest('GET', `/api/users/profile/${userId}`);
      return await response.json();
    } catch (error) {
      throw error;
    }
  };

  const forgotPassword = async (email: string): Promise<void> => {
    try {
      const response = await fetch("/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to request password reset");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (token: string, newPassword: string): Promise<void> => {
    try {
      const response = await fetch("/api/users/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to reset password");
      }
    } catch (error) {
      throw error;
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    register,
    login,
    logout,
    getUserProfile,
    forgotPassword,
    resetPassword,
    requestOtp,
    verifyOtp,
  };
}