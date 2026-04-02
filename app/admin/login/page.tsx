'use client';

import { useState, useEffect } from 'react';
import { useAuthActions } from '@convex-dev/auth/react';
import { useConvexAuth, useQuery } from 'convex/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Lock, Mail, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { api } from '@/convex/_generated/api';

export default function AdminLoginPage() {
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn } = useAuthActions();
  const { isAuthenticated, isLoading: isAuthLoading } = useConvexAuth();
  const user = useQuery(api.queries.getCurrentUser);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthLoading && isAuthenticated && user) {
      if (user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    }
  }, [isAuthLoading, isAuthenticated, user, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const mode = 'signIn';

    try {
      await signIn('password', {
        email,
        password,
        flow: mode,
      });
      // Redirection handled by useEffect
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('InvalidAccountId')) {
          setError(mode === 'signIn' 
            ? 'Account not found. Please check your email or contact the system administrator for initial setup.' 
            : 'An account with this email already exists. Please Sign In.');
        } else if (error.message.includes('InvalidPassword')) {
          setError('Incorrect password. Please try again.');
        } else {
          setError(error.message);
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0b] px-4 py-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-[#161618] border border-white/5 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-3xl">
          <div className="p-8 space-y-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center border border-accent/20">
                <ShieldAlert className="w-8 h-8 text-accent" />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white tracking-tight">
                  Admin Access
                </h1>
                <p className="text-zinc-400 text-sm">
                  Restricted portal for authorized personnel
                </p>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-xl text-center font-medium"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-400 flex items-center gap-2 px-1">
                    <Mail className="w-4 h-4 text-accent" />
                    Admin Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.03] text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-zinc-600"
                    placeholder="admin@access.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-zinc-400 flex items-center gap-2 px-1">
                    <Lock className="w-4 h-4 text-accent" />
                    Secure Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-white/[0.03] text-white focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all placeholder:text-zinc-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full py-6 text-base font-semibold bg-accent hover:bg-accent/90 text-white shadow-accent/20 shadow-xl" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Authenticating...' : 'Enter Dashboard'}
              </Button>
            </form>
          </div>
          
          <div className="px-8 py-6 bg-white/[0.02] border-t border-white/5 text-center">
            <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors flex items-center justify-center gap-2">
              Return to Public Site
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
