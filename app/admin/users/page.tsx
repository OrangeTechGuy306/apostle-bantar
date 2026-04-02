'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, Trash2, Settings } from 'lucide-react';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const users = useQuery(api.queries.getUsers);
  const updateUserRole = useMutation(api.mutations.updateUserRole);

  const toggleUserRole = async (userId: any, currentRole: string | undefined) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    await updateUserRole({ userId, role: newRole });
  };

  const filteredUsers = users?.filter(
    (user) =>
      (user.email ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user.name ?? '').toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Manage Users</h1>
              <p className="text-muted-foreground mt-1">View and manage all registered platform users</p>
            </div>
            <Button asChild>
              <a href="/admin/users/new">Add New User</a>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{users?.length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Users</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{users?.filter(u => u.emailVerificationTime).length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Verified Emails</p>
              </Card>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Users Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">User</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Role</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Verified</th>
                      <th className="px-6 py-4 text-right font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {users === undefined ? (
                      <tr><td colSpan={5} className="text-center py-8 text-muted-foreground italic">Crunching data...</td></tr>
                    ) : (
                      filteredUsers.map((user) => (
                        <tr key={user._id} className="hover:bg-muted/50 transition-colors group">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 flex-shrink-0 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                                {user.name?.[0].toUpperCase() || user.email?.[0].toUpperCase()}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-foreground">{user.name || 'Anonymous'}</div>
                                <div className="text-xs text-muted-foreground">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 inline-flex text-[10px] leading-4 font-semibold rounded-full border ${
                               user.role === 'admin' 
                               ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                               : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                            }`}>
                              {user.role === 'admin' ? 'Admin' : 'Member'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground uppercase">
                             -
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                            {user.emailVerificationTime ? new Date(user.emailVerificationTime).toLocaleDateString() : 'Pending'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0"
                                onClick={() => toggleUserRole(user._id, user.role)}
                                title={user.role === 'admin' ? "Demote to Member" : "Promote to Admin"}
                              >
                                <Settings className={`h-4 w-4 ${user.role === 'admin' ? 'text-amber-500' : ''}`} />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600">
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
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
