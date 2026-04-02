'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function AdminProductsPage() {
  const storeItems = useQuery(api.queries.getStoreItems);

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1">
        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Products Management</h1>
              <p className="text-muted-foreground">Manage store products and inventory.</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
            <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent">
              <option>All Categories</option>
              <option>Books</option>
              <option>Teachings</option>
              <option>Digital</option>
            </select>
          </div>

          {/* Products Table */}
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-background">
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Product Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Category</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Price</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Stock</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {storeItems === undefined ? (
                    <tr><td colSpan={5} className="text-center py-8">Loading products...</td></tr>
                  ) : storeItems.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No products found.</td></tr>
                  ) : (
                    storeItems.map((product) => (
                      <tr key={product._id} className="border-b border-border hover:bg-background/50">
                        <td className="px-6 py-4 font-medium text-foreground">{product.title}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                        <td className="px-6 py-4 font-semibold text-foreground">${product.price.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-semibold px-2 py-1 rounded bg-green-50 text-green-600">
                            In Stock
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
