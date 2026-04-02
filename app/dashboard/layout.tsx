import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { Metadata } from 'next';
import { ProtectedRoute } from '@/components/protected-route';

export const metadata: Metadata = {
  title: 'Dashboard | Apostle Godwin BANTAR Ministry',
  description: 'Manage your account, courses, and prayer requests',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-background">
        <DashboardSidebar />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
