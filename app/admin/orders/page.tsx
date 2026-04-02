'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ShoppingCart, Search, Eye, Trash2 } from 'lucide-react';
import { useState } from 'react';

const orders = [
  { id: 'ORD-001', customer: 'John Doe', amount: '$29.99', status: 'Delivered', date: 'Mar 15, 2024', items: 1 },
  { id: 'ORD-002', customer: 'Jane Smith', amount: '$49.99', status: 'Processing', date: 'Mar 16, 2024', items: 1 },
  { id: 'ORD-003', customer: 'David Brown', amount: '$79.99', status: 'Delivered', date: 'Mar 14, 2024', items: 2 },
  { id: 'ORD-004', customer: 'Sarah Williams', amount: '$39.99', status: 'Pending', date: 'Mar 17, 2024', items: 1 },
  { id: 'ORD-005', customer: 'Mike Johnson', amount: '$89.99', status: 'Delivered', date: 'Mar 13, 2024', items: 3 },
  { id: 'ORD-006', customer: 'Emily Davis', amount: '$59.99', status: 'Processing', date: 'Mar 16, 2024', items: 1 },
];

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage Orders</h1>
            <p className="text-muted-foreground mt-1">View and manage all customer orders</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{orders.length}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Orders</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">${orders.reduce((sum, o) => sum + parseFloat(o.amount.replace('$', '')), 0).toFixed(2)}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Revenue</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{orders.filter(o => o.status === 'Delivered').length}</div>
                <p className="text-sm text-muted-foreground mt-1">Delivered</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length}</div>
                <p className="text-sm text-muted-foreground mt-1">In Progress</p>
              </Card>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search orders by ID or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Orders Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Order ID</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Customer</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Amount</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Items</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Date</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 font-medium text-accent">{order.id}</td>
                        <td className="px-6 py-4 text-foreground">{order.customer}</td>
                        <td className="px-6 py-4 font-semibold text-foreground">{order.amount}</td>
                        <td className="px-6 py-4 text-muted-foreground">{order.items} item{order.items > 1 ? 's' : ''}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
