'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Heart, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function PrayerRequestsPage() {
  const requests = useQuery(api.queries.getMyPrayerRequests);

  return (
    <div className="p-6 sm:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">My Prayer Requests</h1>
          <p className="text-muted-foreground">Track the status of your spiritual petitions.</p>
        </div>
        <Button asChild className="shadow-lg shadow-accent/20">
          <Link href="/prayer-request">Submit New Request</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {requests === undefined ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-dashed border-border">
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium text-foreground">No requests found</h3>
            <p className="text-muted-foreground mt-1 mb-6">You haven't submitted any prayer requests yet.</p>
            <Button variant="outline" asChild>
              <Link href="/prayer-request">Submit Your First Request</Link>
            </Button>
          </div>
        ) : (
          requests.map((req) => (
            <div key={req._id} className="rounded-xl border border-border bg-card p-6 hover:border-accent/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Heart className="w-24 h-24 -mr-8 -mt-8" />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${req.status === 'prayed' ? 'bg-green-500/10' : 'bg-accent/10'}`}>
                      {req.status === 'prayed' ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <Clock className="h-5 w-5 text-accent" />
                      )}
                    </div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      req.status === 'prayed' ? 'text-green-500' : 'text-accent'
                    }`}>
                      {req.status === 'prayed' ? 'Prayed For' : 'Pending Intercession'}
                    </span>
                  </div>
                  
                  <p className="text-foreground font-medium leading-relaxed">
                    {req.request}
                  </p>
                  
                  <div className="text-xs text-muted-foreground flex items-center gap-4">
                    <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${req.isPublic ? 'bg-blue-400' : 'bg-gray-400'}`} />
                      {req.isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-red-500">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
