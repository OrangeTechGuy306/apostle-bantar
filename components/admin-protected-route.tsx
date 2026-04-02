'use client';

import { useConvexAuth, useQuery } from 'convex/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { api } from '@/convex/_generated/api';

export function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading: isAuthLoading } = useConvexAuth();
  const user = useQuery(api.queries.getCurrentUser);
  const router = useRouter();

  useEffect(() => {
    // If not loading and not authenticated, go to admin login
    if (!isAuthLoading && !isAuthenticated) {
      router.push('/admin/login');
      return;
    }

    // If authenticated and user data loaded, check role
    if (!isAuthLoading && isAuthenticated && user !== undefined) {
      if (user === null || user.role !== 'admin') {
        // Not an admin - redirect to dashboard after a small delay to allow state to settle
        const timer = setTimeout(() => {
          router.push('/dashboard');
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [isAuthLoading, isAuthenticated, user, router]);

  // Show loading while we are checking auth OR while we are waiting for user data
  if (isAuthLoading || (isAuthenticated && user === undefined)) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground animate-pulse">Verifying Credentials...</p>
        </div>
      </div>
    );
  }

  // If not authenticated or not an admin, don't show children
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return null;
  }

  return <>{children}</>;
}
