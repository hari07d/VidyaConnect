// Hook for Replit Auth (social media login - Google, GitHub, X, Apple)
// Reference: blueprint:javascript_log_in_with_replit

import { useQuery } from "@tanstack/react-query";

export interface ReplitAuthUser {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  linkedUserId?: number | null;
  linkedUser?: {
    id: number;
    name: string;
    email: string;
    mobileNumber?: string;
  };
}

export function useAuth() {
  const { data: user, isLoading } = useQuery<ReplitAuthUser>({
    queryKey: ["/api/replit/user"],
    retry: false,
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}

// Helper function to check if an error is an unauthorized error
export function isUnauthorizedError(error: Error): boolean {
  return /^401: .*Unauthorized/.test(error.message);
}
