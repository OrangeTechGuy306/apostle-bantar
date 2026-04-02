import { AdminSidebar } from '@/components/admin-sidebar';
import { Metadata } from 'next';
import { AdminProtectedRoute } from '@/components/admin-protected-route';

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
    <AdminProtectedRoute>
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </AdminProtectedRoute>
  );
}
