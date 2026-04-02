'use client';

import { useState, useEffect } from 'react';
import { useAuthActions } from '@convex-dev/auth/react';
import { useConvexAuth, useQuery } from 'convex/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Lock, Mail } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { api } from '@/convex/_generated/api';

export default function LoginPage() {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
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
    const confirmPassword = formData.get('confirmPassword') as string;

    if (mode === 'signUp' && password !== confirmPassword) {
      setError('Passwords do not match');
      setIsSubmitting(false);
      return;
    }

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
            ? 'Account not found. Please check your email or "Create Account" instead.' 
            : 'An account with this email already exists with these credentials. Please Sign In.');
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
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl bg-card/80">
          <div className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-foreground">
                {mode === 'signIn' ? 'Welcome Back' : 'Join Our Community'}
              </h1>
              <p className="text-muted-foreground text-sm">
                {mode === 'signIn' 
                  ? 'Sign in to access your dashboard' 
                  : 'Create an account to start your spiritual journey'}
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg text-center font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Mail className="w-4 h-4 text-accent" />
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Lock className="w-4 h-4 text-accent" />
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    placeholder="••••••••"
                  />
                </div>

                {mode === 'signUp' && (
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Lock className="w-4 h-4 text-accent" />
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full py-6 text-base font-semibold shadow-accent/20 shadow-lg hover:shadow-accent/40" 
                disabled={isSubmitting}
              >
                {isSubmitting 
                  ? (mode === 'signIn' ? 'Signing in...' : 'Creating Account...') 
                  : (mode === 'signIn' ? 'Sign In' : 'Create Account')}
              </Button>
            </form>

            <div className="text-center">
              <button 
                onClick={() => {
                  setMode(mode === 'signIn' ? 'signUp' : 'signIn');
                  setError('');
                }}
                className="text-sm text-accent hover:underline"
              >
                {mode === 'signIn' 
                  ? "Don't have an account? Create one" 
                  : "Already have an account? Sign in"}
              </button>
            </div>
          </div>
        </div>


        <div className="text-center mt-8 space-x-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-accent transition-colors">Return Home</Link>
          <span>•</span>
          <Link href="/contact" className="hover:text-accent transition-colors">Need Help?</Link>
        </div>
      </motion.div>
    </div>
  );
}
