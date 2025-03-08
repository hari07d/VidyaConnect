import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { AdminUser } from "@shared/schema";

// Higher-order component for admin route protection
export function withAdminAuth<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  return function ProtectedRoute(props: P) {
    const [location, setLocation] = useLocation();
    const { data: admin, isLoading } = useQuery<AdminUser | null>({
      queryKey: ["/api/admin/me"],
      staleTime: 5 * 60 * 1000, // 5 minutes
    });

    useEffect(() => {
      if (!isLoading && !admin) {
        setLocation("/admin/login");
      }
    }, [admin, isLoading, setLocation]);

    if (isLoading) {
      return <div>Loading...</div>;
    }

    if (!admin) {
      return null;
    }

    return <Component {...props} />;
  };
}