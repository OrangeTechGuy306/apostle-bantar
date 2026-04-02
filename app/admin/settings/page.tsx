'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, Globe, Lock, Palette } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <main className="flex-1">
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
            <p className="text-muted-foreground">Configure system-wide settings and preferences.</p>
          </div>

          <div className="max-w-2xl space-y-6">
            {/* General Settings */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <SettingsIcon className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">General Settings</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Site Name</label>
                  <input
                    type="text"
                    defaultValue="Apostle Godwin BANTAR Ministry"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Support Email</label>
                  <input
                    type="email"
                    defaultValue="support@ministry.com"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <input
                    type="tel"
                    defaultValue="+1 (555) 123-4567"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Email Settings */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Email Configuration</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">SMTP Server</label>
                  <input
                    type="text"
                    placeholder="smtp.gmail.com"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">SMTP Port</label>
                  <input
                    type="number"
                    defaultValue="587"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Enable SMTP</label>
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>
              </div>
            </div>

            {/* Theme Settings */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Palette className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Theme & Appearance</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Primary Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      defaultValue="#1a73e8"
                      className="h-10 w-10 rounded-lg border border-border cursor-pointer"
                    />
                    <input
                      type="text"
                      defaultValue="#1a73e8"
                      className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Accent Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      defaultValue="#f97316"
                      className="h-10 w-10 rounded-lg border border-border cursor-pointer"
                    />
                    <input
                      type="text"
                      defaultValue="#f97316"
                      className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="rounded-lg border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Security</h2>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Enable Two-Factor Auth</p>
                    <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">API Rate Limiting</p>
                    <p className="text-sm text-muted-foreground">Enable rate limiting on API endpoints</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Maintenance Mode</p>
                    <p className="text-sm text-muted-foreground">Put the site in maintenance mode</p>
                  </div>
                  <input type="checkbox" className="w-4 h-4" />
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
