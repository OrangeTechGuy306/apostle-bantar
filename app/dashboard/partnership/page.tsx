'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Star, ShieldCheck, Heart, ArrowRight, Wallet } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function PartnershipDashboardPage() {
  const partnership = useQuery(api.queries.getPartnershipStatus);

  const levels = {
    bronze: { color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
    silver: { color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20' },
    gold: { color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  };

  return (
    <div className="p-6 sm:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Partnership Hub</h1>
          <p className="text-muted-foreground">Manage your commitment to our global mission.</p>
        </div>
        {!partnership && (
           <Button asChild className="bg-accent hover:bg-accent/90 transition-all shadow-lg shadow-accent/20">
             <Link href="/partnership">Become a Partner</Link>
           </Button>
        )}
      </div>

      {!partnership ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8 border-dashed border-2 border-border bg-muted/5 flex flex-col items-center text-center space-y-6">
            <div className="p-4 bg-accent/10 rounded-full text-accent">
               <ShieldCheck className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Level Up Your Impact</h2>
              <p className="text-muted-foreground max-w-sm">
                You are currently a friend of the ministry. Join our formal partnership program to access exclusive resources and deeper engagement.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
               <div className="space-y-1">
                 <div className="h-2 rounded-full bg-orange-500/30" />
                 <p className="text-[10px] uppercase font-bold text-orange-500">Bronze</p>
               </div>
               <div className="space-y-1">
                 <div className="h-2 rounded-full bg-gray-400/30" />
                 <p className="text-[10px] uppercase font-bold text-gray-400">Silver</p>
               </div>
               <div className="space-y-1">
                 <div className="h-2 rounded-full bg-amber-500/30" />
                 <p className="text-[10px] uppercase font-bold text-amber-500">Gold</p>
               </div>
            </div>
            <Button asChild className="w-full">
              <Link href="/partnership">View Partnership Benefits</Link>
            </Button>
          </Card>

          <div className="space-y-6">
             <h3 className="text-xl font-bold text-foreground">Why Partner?</h3>
             <div className="space-y-4">
                {[
                  { icon: <Heart className="w-5 h-5 text-accent" />, title: 'Global Outreach', desc: 'Directly fund missions and community programs.' },
                  { icon: <Star className="w-5 h-5 text-accent" />, title: 'Exclusive Access', desc: 'Access deep-dive school modules and prophetic sessions.' },
                  { icon: <ShieldCheck className="w-5 h-5 text-accent" />, title: 'Ministry Support', desc: 'Sustain the day-to-day operations of the gospel.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-card border border-border">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
           {/* Active Partnership Header */}
           <Card className="p-8 bg-gradient-to-br from-card to-muted/20 border-accent/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-accent opacity-5">
                <Star className="w-48 h-48" />
             </div>
             
             <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
               <div className={`w-24 h-24 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${levels[partnership.level as keyof typeof levels].bg}`}>
                  <Star className={`w-12 h-12 ${levels[partnership.level as keyof typeof levels].color}`} />
               </div>
               <div className="flex-1 text-center md:text-left space-y-2">
                 <div className="flex items-center justify-center md:justify-start gap-3">
                   <h2 className="text-3xl font-bold text-foreground capitalize">{partnership.level} Partner</h2>
                   <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold uppercase tracking-wider">
                     {partnership.status}
                   </span>
                 </div>
                 <p className="text-muted-foreground">Thank you for your faithful commitment since {new Date(partnership.startDate).toLocaleDateString()}.</p>
               </div>
               <div className="shrink-0 space-y-2 w-full md:w-auto">
                 <Button className="w-full gap-2">
                    <Wallet className="w-4 h-4" /> Manage Contribution
                 </Button>
               </div>
             </div>
           </Card>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-foreground">Contribution History</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border">
                    <div>
                      <p className="font-medium text-sm">Last Contribution</p>
                      <p className="text-xs text-muted-foreground">{partnership.lastContribution ? new Date(partnership.lastContribution).toLocaleDateString() : 'No history yet'}</p>
                    </div>
                    <span className="font-bold text-accent">
                      {partnership.level === 'bronze' ? '$50.00' : partnership.level === 'silver' ? '$250.00' : '$1,000.00'}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-foreground">Your Benefits</h3>
                <div className="grid grid-cols-1 gap-2">
                   {['Monthly Newsletter', 'Prayer Updates', 'Exclusive Resources'].map((benefit, i) => (
                     <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> {benefit}
                     </div>
                   ))}
                   {partnership.level !== 'bronze' && (
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Priority Support
                     </div>
                   )}
                </div>
              </Card>
           </div>
        </div>
      )}
    </div>
  );
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
    </svg>
  );
}
