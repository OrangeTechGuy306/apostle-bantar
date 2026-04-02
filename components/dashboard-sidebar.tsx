'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { User, ShoppingCart, BookOpen, Heart, Settings, LogOut } from 'lucide-react';

export function DashboardSidebar() {
  const pathname = usePathname();

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'user':
        return <User className="h-5 w-5" />;
      case 'cart':
        return <ShoppingCart className="h-5 w-5" />;
      case 'book':
        return <BookOpen className="h-5 w-5" />;
      case 'heart':
        return <Heart className="h-5 w-5" />;
      case 'settings':
        return <Settings className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const menuItems = [
    { label: 'Profile', href: '/dashboard/profile', icon: 'user' },
    { label: 'Partnership', href: '/dashboard/partnership', icon: 'heart' },
    { label: 'Orders', href: '/dashboard/orders', icon: 'cart' },
    { label: 'Courses', href: '/dashboard/courses', icon: 'book' },
    { label: 'Prayer Requests', href: '/dashboard/prayer-requests', icon: 'heart' },
    { label: 'Settings', href: '/dashboard/settings', icon: 'settings' },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card min-h-screen sticky top-20">
      <div className="p-6 space-y-8">
        {/* Dashboard Header */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">Dashboard</h2>
          <p className="text-xs text-muted-foreground">Welcome back!</p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:bg-muted'
                )}
              >
                {renderIcon(item.icon)}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-border pt-4">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
