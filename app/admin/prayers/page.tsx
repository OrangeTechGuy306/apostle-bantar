'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Search, Eye, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function AdminPrayersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const prayers = useQuery(api.queries.getAllPrayerRequests);
  const updateStatus = useMutation(api.mutations.updatePrayerStatus);

  const handleMarkAsPrayed = async (id: any, currentStatus: string) => {
    const newStatus = currentStatus === 'prayed' ? 'pending' : 'prayed';
    await updateStatus({ id, status: newStatus });
  };

  const filteredPrayers = prayers?.filter(
    (prayer) =>
      prayer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prayer.request.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prayer.email && prayer.email.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || [];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1">
        <div className="bg-card border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Prayer Requests</h1>
              <p className="text-muted-foreground mt-1">Manage and intercede for community requests</p>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
               <Heart className="w-4 h-4" /> Global Intercession
            </Button>
          </div>
        </div>

        <div className="p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 text-center border-accent/20">
                <div className="text-3xl font-bold text-accent">{prayers?.length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Requests</p>
              </Card>
              <Card className="p-4 text-center border-accent/20">
                <div className="text-3xl font-bold text-accent">{prayers?.filter(p => p.status === 'pending').length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Pending Intercession</p>
              </Card>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search requests by name or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <Card className="overflow-hidden border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Petitioner</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Request Synopsis</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Date Submitted</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prayers === undefined ? (
                      <tr><td colSpan={5} className="text-center py-8">Loading prayer requests...</td></tr>
                    ) : filteredPrayers.length === 0 ? (
                      <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No requests found.</td></tr>
                    ) : (
                      filteredPrayers.map((prayer) => (
                        <tr key={prayer._id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-foreground">{prayer.name}</div>
                            {prayer.email && <div className="text-xs text-muted-foreground">{prayer.email}</div>}
                          </td>
                          <td className="px-6 py-4 w-1/3">
                            <div className="line-clamp-2 text-muted-foreground">{prayer.request}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full w-fit ${
                              prayer.status === 'prayed' ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'
                            }`}>
                              {prayer.status === 'prayed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              {prayer.status === 'prayed' ? 'Prayed For' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">
                            {new Date(prayer.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                title={prayer.status === 'prayed' ? "Mark as Pending" : "Mark as Prayed"}
                                onClick={() => handleMarkAsPrayed(prayer._id, prayer.status || 'pending')}
                                className={prayer.status === 'prayed' ? 'text-green-500' : 'text-muted-foreground'}
                              >
                                <Heart className={`h-4 w-4 ${prayer.status === 'prayed' ? 'fill-current' : ''}`} />
                              </Button>
                              <Button variant="ghost" size="sm" title="View Full Request">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" title="Delete Request">
                                <Trash2 className="h-4 w-4 text-red-600" />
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
