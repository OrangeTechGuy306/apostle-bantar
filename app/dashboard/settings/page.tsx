'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { Button } from '@/components/ui/button';
import { Bell, Lock, Eye } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <main className="flex-1">
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your account preferences and settings.</p>
          </div>

          <div className="max-w-2xl space-y-6">
            {/* Notifications */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Notifications</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates about courses and orders' },
                  { label: 'Course Updates', desc: 'Get notified about new lessons and materials' },
                  { label: 'Promotional Emails', desc: 'Receive special offers and announcements' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <label className="flex items-center cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                      <span className="sr-only">{item.label}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Privacy & Security</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Change Password</p>
                    <p className="text-sm text-muted-foreground">Update your password regularly</p>
                  </div>
                  <Button variant="outline">Change</Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                  </div>
                  <Button variant="outline">Enable</Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Active Sessions</p>
                    <p className="text-sm text-muted-foreground">Manage your logged in devices</p>
                  </div>
                  <Button variant="outline">View</Button>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Eye className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Preferences</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Theme</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent">
                    <option>Light</option>
                    <option>Dark</option>
                    <option>System</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Language</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="rounded-lg border border-red-200 bg-red-50 p-6 space-y-4">
              <h2 className="text-xl font-bold text-red-600">Danger Zone</h2>

              <div className="space-y-4 border-t border-red-200 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-red-600">Delete Account</p>
                    <p className="text-sm text-red-600/70">Permanently delete your account and all data</p>
                  </div>
                  <Button variant="destructive">Delete</Button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button>Save Changes</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
