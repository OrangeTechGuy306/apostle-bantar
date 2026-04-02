import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* 404 Icon */}
        <div className="space-y-2">
          <div className="text-6xl sm:text-7xl font-bold text-accent">404</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Page Not Found</h1>
        </div>

        {/* Description */}
        <p className="text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Don&apos;t worry, we can help you find what you need.
        </p>

        {/* Suggestions */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-3 text-left">
          <p className="text-sm font-semibold text-foreground">Here are some helpful links:</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Check the URL for typos</li>
            <li>• Try using the search function</li>
            <li>• Browse our main navigation menu</li>
            <li>• Contact us if you need assistance</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="flex-1">
            <Link href="/" className="flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/contact" className="flex items-center justify-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </div>

        {/* Quick Links */}
        <div className="pt-6 border-t border-border space-y-3">
          <p className="text-xs text-muted-foreground">Quick Links:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link href="/about" className="text-accent hover:text-accent/80 text-sm underline">
              About
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/school" className="text-accent hover:text-accent/80 text-sm underline">
              Courses
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/store" className="text-accent hover:text-accent/80 text-sm underline">
              Store
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/prayer-request" className="text-accent hover:text-accent/80 text-sm underline">
              Prayer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
