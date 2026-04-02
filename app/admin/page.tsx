'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users, ShoppingCart, BookOpen, TrendingUp, Eye, Download } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1">
        <div className="p-6 sm:p-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Overview of ministry operations and metrics.</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Users', value: '2,345', change: '+12%', iconName: 'users' },
              { label: 'Orders', value: '1,234', change: '+8%', iconName: 'cart' },
              { label: 'Courses', value: '15', change: '+2', iconName: 'book' },
              { label: 'Revenue', value: '$45,230', change: '+23%', iconName: 'trending' },
            ].map((metric) => {
              const getIcon = () => {
                switch (metric.iconName) {
                  case 'users':
                    return <Users className="h-4 w-4 text-accent" />;
                  case 'cart':
                    return <ShoppingCart className="h-4 w-4 text-accent" />;
                  case 'book':
                    return <BookOpen className="h-4 w-4 text-accent" />;
                  case 'trending':
                    return <TrendingUp className="h-4 w-4 text-accent" />;
                  default:
                    return null;
                }
              };
              return (
                <div key={metric.label} className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{metric.label}</span>
                    {getIcon()}
                  </div>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <p className="text-xs text-green-600">{metric.change} this month</p>
                </div>
              );
            })}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Users */}
            <div className="lg:col-span-2 rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Recent Users</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/admin/users">View All</Link>
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'John Doe', email: 'john@example.com', status: 'Active', date: 'Today' },
                  { name: 'Jane Smith', email: 'jane@example.com', status: 'Active', date: 'Yesterday' },
                  { name: 'David Brown', email: 'david@example.com', status: 'Inactive', date: '2 days ago' },
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                    <div>
                      <p className="font-medium text-foreground text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${
                        user.status === 'Active'
                          ? 'bg-green-50 text-green-600'
                          : 'bg-gray-50 text-gray-600'
                      }`}>
                        {user.status}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{user.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-foreground">Activity</h2>

              <div className="space-y-4">
                {[
                  { action: 'New course enrollment', time: '2 hours ago' },
                  { action: 'Product purchase', time: '4 hours ago' },
                  { action: 'User registered', time: 'Today' },
                  { action: 'Prayer request submitted', time: 'Yesterday' },
                  { action: 'New partnership inquiry', time: '2 days ago' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                    <div className="h-2 w-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="rounded-lg border border-border bg-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Recent Orders</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/orders">View All</Link>
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left font-semibold text-foreground">Order ID</th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">Customer</th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">Amount</th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">Status</th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 'ORD-001', customer: 'John Doe', amount: '$99.99', status: 'Completed', date: 'Today' },
                    { id: 'ORD-002', customer: 'Jane Smith', amount: '$49.99', status: 'Pending', date: 'Today' },
                    { id: 'ORD-003', customer: 'David Brown', amount: '$149.99', status: 'Completed', date: 'Yesterday' },
                  ].map((order) => (
                    <tr key={order.id} className="border-b border-border hover:bg-background/50">
                      <td className="px-4 py-3 font-medium text-foreground">{order.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{order.customer}</td>
                      <td className="px-4 py-3 font-semibold text-foreground">{order.amount}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${
                          order.status === 'Completed'
                            ? 'bg-green-50 text-green-600'
                            : 'bg-yellow-50 text-yellow-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
