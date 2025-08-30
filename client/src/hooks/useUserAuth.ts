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
  email: string;
  password: string;
}

export interface UserRegistration {
  email: string;
  password: string;
  name: string;
  mobileNumber?: string;
}

export function useUserAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('seva-user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('seva-user');
      }
    }
    setIsLoading(false);
  }, []);

  const register = async (userData: UserRegistration): Promise<User> => {
    try {
      const response = await apiRequest('/api/users/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      
      const newUser = await response.json();
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('seva-user', JSON.stringify(newUser));
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const login = async (credentials: UserLogin): Promise<User> => {
    try {
      const response = await apiRequest('/api/users/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      
      const loggedInUser = await response.json();
      setUser(loggedInUser);
      setIsAuthenticated(true);
      localStorage.setItem('seva-user', JSON.stringify(loggedInUser));
      return loggedInUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('seva-user');
  };

  const getUserProfile = async (userId: number): Promise<User> => {
    try {
      const response = await apiRequest(`/api/users/profile/${userId}`);
      return await response.json();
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
  };
}