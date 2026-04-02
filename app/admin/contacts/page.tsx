'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mail, Search, MessageSquare, Trash2, Eye, UserPlus, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function AdminContactsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const contacts = useQuery(api.queries.getContacts);
  const onboardPartner = useMutation(api.mutations.createPartnership);

  const handleOnboard = async (userId: any, level: string) => {
    if (!userId) return;
    try {
      await onboardPartner({ userId, level: level || 'bronze' });
      alert('User successfully onboarded as a partner!');
    } catch (error) {
      console.error('Failed to onboard partner:', error);
    }
  };

  const filteredContacts = contacts?.filter(
    (contact) => {
      const matchesSearch = 
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.message.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = filterType === 'all' || contact.type === filterType;
      
      return matchesSearch && matchesType;
    }
  ) || [];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1">
        <div className="bg-card border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Inquiries & Partnerships</h1>
              <p className="text-muted-foreground mt-1">Review contact form submissions and partnership requests</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                 <Mail className="w-4 h-4" /> Export
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4 text-center border-accent/20">
                <div className="text-3xl font-bold text-accent">{contacts?.length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Submissions</p>
              </Card>
              <Card className="p-4 text-center border-accent/20">
                <div className="text-3xl font-bold text-amber-500">{contacts?.filter(c => c.type === 'partnership').length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Partnership Requests</p>
              </Card>
              <Card className="p-4 text-center border-accent/20">
                <div className="text-3xl font-bold text-blue-500">{contacts?.filter(c => c.type === 'contact').length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">General Inquiries</p>
              </Card>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search messages by name, email, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div className="flex bg-muted p-1 rounded-lg">
                {['all', 'contact', 'partnership'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      filterType === type 
                        ? 'bg-background text-foreground shadow-sm' 
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <Card className="overflow-hidden border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Sender</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Message Preview</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Type</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Date Received</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts === undefined ? (
                      <tr><td colSpan={5} className="text-center py-8">Loading communications...</td></tr>
                    ) : filteredContacts.length === 0 ? (
                      <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No messages found.</td></tr>
                    ) : (
                      filteredContacts.map((contact) => (
                        <tr key={contact._id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-foreground">{contact.name}</div>
                            <div className="text-xs text-muted-foreground">{contact.email}</div>
                          </td>
                          <td className="px-6 py-4 w-1/3">
                            <div className="line-clamp-2 text-muted-foreground flex items-start gap-2">
                              <MessageSquare className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              {contact.message}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                               <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                 contact.type === 'partnership' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                               }`}>
                                 {contact.type}
                               </span>
                               {contact.level && (
                                 <p className="text-[10px] text-muted-foreground font-medium italic">Level: {contact.level}</p>
                               )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-muted-foreground text-center">
                            <div className="flex items-center justify-center gap-2">
                              {contact.type === 'partnership' && (
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  title={contact.userId ? "Onboard as Partner" : "Guest inquiry (No account)"} 
                                  className="text-amber-500"
                                  onClick={() => handleOnboard(contact.userId, contact.level || 'bronze')}
                                  disabled={!contact.userId}
                                >
                                  <UserPlus className="h-4 w-4" />
                                </Button>
                              )}
                              <Button variant="ghost" size="sm" title="Mark Processed" className="text-green-500">
                                <CheckCircle2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" title="Delete record">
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
