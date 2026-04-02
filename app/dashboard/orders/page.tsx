'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { ShoppingCart, Download, Eye } from 'lucide-react';

export default function OrdersPage() {
  const orders = [
    { id: 'ORD-001', date: 'Mar 15, 2024', items: 'The Foundation of Faith', total: '$29.99', status: 'Delivered' },
    { id: 'ORD-002', date: 'Mar 10, 2024', items: 'Prophetic Insights Series', total: '$49.99', status: 'Delivered' },
    { id: 'ORD-003', date: 'Mar 05, 2024', items: 'Leadership Bundle (3 courses)', total: '$79.99', status: 'Delivered' },
    { id: 'ORD-004', date: 'Feb 28, 2024', items: 'Daily Devotional 2024', total: '$19.99', status: 'Delivered' },
    { id: 'ORD-005', date: 'Feb 20, 2024', items: 'Prayer Mastery Course', total: '$89.99', status: 'Delivered' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
            <p className="text-muted-foreground mt-1">View and manage your purchases</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{orders.length}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Orders</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">$269.95</div>
                <p className="text-sm text-muted-foreground mt-1">Total Spent</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">100%</div>
                <p className="text-sm text-muted-foreground mt-1">Delivered</p>
              </Card>
            </div>

            {/* Orders Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Order ID</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Date</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Item</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Amount</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-accent">{order.id}</td>
                        <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                        <td className="px-6 py-4 text-foreground">{order.items}</td>
                        <td className="px-6 py-4 font-semibold text-foreground">{order.total}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Continue Shopping */}
            <Card className="p-8 text-center space-y-4 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mx-auto">
                <ShoppingCart className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Ready to expand your library?</h3>
              <p className="text-muted-foreground">Browse more courses and resources to continue your journey</p>
              <Button asChild>
                <Link href="/store">Continue Shopping</Link>
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
