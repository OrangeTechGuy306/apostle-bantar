import { AdminSidebar } from '@/components/admin-sidebar';
import { Metadata } from 'next';
import { ProtectedRoute } from '@/components/protected-route';

export const metadata: Metadata = {
  title: 'Admin Panel | Apostle Godwin BANTAR Ministry',
  description: 'Manage users, products, orders, and courses',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
