'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ShoppingCart, BookOpen, Heart, Settings, ArrowRight } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function DashboardPage() {
  const user = useQuery(api.queries.getCurrentUser);
  const stats = useQuery(api.queries.getMyDashboardStats);

  return (
    <div className="p-6 sm:p-8 space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              Welcome Back, {user?.name || user?.email?.split('@')[0] || 'User'}
            </h1>
            <p className="text-muted-foreground">Here's what's happening with your account today.</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Active Courses', value: stats?.courses || 0, iconName: 'book' },
              { label: 'Orders', value: stats?.orders || 0, iconName: 'cart' },
              { label: 'Prayer Requests', value: stats?.prayers || 0, iconName: 'heart' },
              { label: 'Points', value: '450', iconName: 'settings' },
            ].map((stat) => {
              const getIcon = () => {
                switch (stat.iconName) {
                  case 'book':
                    return <BookOpen className="h-4 w-4 text-accent" />;
                  case 'cart':
                    return <ShoppingCart className="h-4 w-4 text-accent" />;
                  case 'heart':
                    return <Heart className="h-4 w-4 text-accent" />;
                  case 'settings':
                    return <Settings className="h-4 w-4 text-accent" />;
                  default:
                    return null;
                }
              };
              return (
                <div key={stat.label} className="rounded-lg border border-border bg-card p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                    {getIcon()}
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Courses */}
            <div className="lg:col-span-2 rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Active Courses</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/courses">View All</Link>
                </Button>
              </div>

              <div className="space-y-6 py-4">
                {stats?.courses === 0 ? (
                  <div className="text-center py-8 space-y-3">
                    <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-muted-foreground">You haven't enrolled in any courses yet.</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/school">Explore Courses</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Course list placeholder for now as we don't have enrollments table */}
                    <p className="text-sm text-muted-foreground italic">Course detail tracking coming soon.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Recent Orders</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/orders">View All</Link>
                </Button>
              </div>

              <div className="space-y-3">
                {stats?.orders === 0 ? (
                   <p className="text-sm text-muted-foreground text-center py-8">No recent orders.</p>
                ) : (
                  <div className="space-y-3 font-medium text-sm">
                    {/* Mock data removed/simplified until orders table is live */}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-lg border border-border bg-card p-6 space-y-4">
            <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/prayer-request">
                  <Heart className="mr-2 h-4 w-4" />
                  Submit Prayer
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/store">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Browse Store
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/school">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Explore School
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/dashboard/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </Button>
            </div>
          </div>
    </div>
  );
}
