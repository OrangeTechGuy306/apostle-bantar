'use client';

import { Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 space-y-4">
      {/* Rating */}
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-accent text-accent"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground leading-relaxed italic">
        &quot;{quote}&quot;
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-3 pt-2 border-t border-border">
        {avatar && (
          <img
            src={avatar}
            alt={author}
            className="h-10 w-10 rounded-full object-cover"
          />
        )}
        <div className="flex-1">
          <p className="font-semibold text-sm text-foreground">{author}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}
