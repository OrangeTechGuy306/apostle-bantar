'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { BarChart3, Users, ShoppingCart, BookOpen, Settings, LogOut, Heart, Mail } from 'lucide-react';

export function AdminSidebar() {
  const pathname = usePathname();

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'chart':
        return <BarChart3 className="h-5 w-5" />;
      case 'users':
        return <Users className="h-5 w-5" />;
      case 'cart':
        return <ShoppingCart className="h-5 w-5" />;
      case 'book':
        return <BookOpen className="h-5 w-5" />;
      case 'heart':
        return <Heart className="h-5 w-5" />;
      case 'mail':
        return <Mail className="h-5 w-5" />;
      case 'settings':
        return <Settings className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const menuItems = [
    { label: 'Dashboard', href: '/admin', icon: 'chart' },
    { label: 'Users', href: '/admin/users', icon: 'users' },
    { label: 'Products', href: '/admin/products', icon: 'cart' },
    { label: 'Courses', href: '/admin/courses', icon: 'book' },
    { label: 'Prayers', href: '/admin/prayers', icon: 'heart' },
    { label: 'Contacts', href: '/admin/contacts', icon: 'mail' },
    { label: 'Settings', href: '/admin/settings', icon: 'settings' },
  ];

  return (
    <aside className="w-64 border-r border-border bg-card min-h-screen sticky top-20">
      <div className="p-6 space-y-8">
        {/* Admin Header */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">Admin Panel</h2>
          <p className="text-xs text-muted-foreground">Management</p>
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
