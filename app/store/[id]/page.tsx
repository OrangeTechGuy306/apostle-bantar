'use client';

import { Button } from '@/components/ui/button';
import { TestimonialCard } from '@/components/testimonial-card';
import Link from 'next/link';
import { Star, Heart, Share2, Gift, Download, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const productData: Record<string, any> = {
  '1': {
    name: 'Foundations of Faith',
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.9,
    reviews: 247,
    category: 'Book',
    inStock: true,
    students: 1250,
    description: 'A comprehensive guide to building a strong spiritual foundation in God\'s word.',
    features: [
      '280 pages of biblical insights',
      'Study guide included',
      'Practical application exercises',
      'Daily devotionals (90 days)',
      'Referenced scripture passages',
      'Video teachings (3 hours)',
    ],
    details: 'This powerful book by Apostle Godwin BANTAR takes you on a journey through biblical foundations that strengthen your faith. Each chapter builds upon the last, creating a complete framework for understanding God\'s word and living it out daily.',
  },
  '2': {
    name: 'Prophetic Insights Series',
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.8,
    reviews: 189,
    category: 'Digital Course',
    inStock: true,
    students: 845,
    description: 'Learn to recognize and understand prophetic messages in your life.',
    features: [
      '12 video lessons (4+ hours)',
      'Interactive workbooks',
      'Discussion forums',
      'Monthly live Q&A sessions',
      'Certificate of completion',
      'Lifetime updates',
    ],
    details: 'Master the art of recognizing and interpreting prophetic messages. This comprehensive course walks you through historical context, types of prophecy, testing messages, and operating in prophetic gifting.',
  },
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  const [id, setId] = useState<string>('');

  React.useEffect(() => {
    params.then((p) => setId(p.id));
  }, [params]);

  const product = productData[id] || productData['1'];

  const handleAddToCart = () => {
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
      duration: 3000,
    });
  };

  return (
    <>
      {/* Product Header */}
      <div className="w-full bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/store" className="text-accent hover:text-accent/80 text-sm font-medium mb-4 inline-block">
            ← Back to Store
          </Link>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-accent uppercase tracking-wide">{product.category}</p>
            <h1 className="text-4xl font-bold text-foreground">{product.name}</h1>
          </div>
        </div>
      </div>

      {/* Product Content */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Image Section */}
              <div className="rounded-lg border border-border bg-card overflow-hidden aspect-video flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center">
                  <Gift className="h-24 w-24 text-accent/40" />
                </div>
              </div>

              {/* Rating & Reviews */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-semibold text-foreground">{product.rating}</p>
                  <p className="text-muted-foreground">({product.reviews} reviews)</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">About This {product.category}</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* What's Included */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">What&apos;s Included</h2>
                <div className="space-y-3">
                  {product.features.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-muted-foreground leading-relaxed">{product.details}</p>
              </div>
            </div>

            {/* Right Column - Purchase Card */}
            <div className="space-y-6 h-fit sticky top-24">
              <div className="rounded-lg border-2 border-border bg-card p-8 space-y-6">
                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <p className="text-4xl font-bold text-accent">${product.price.toFixed(2)}</p>
                    {product.originalPrice && (
                      <>
                        <p className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</p>
                        <span className="text-sm font-semibold bg-accent/10 text-accent px-2 py-1 rounded">
                          Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">One-time payment</p>
                </div>

                {/* Stats */}
                <div className="space-y-3 py-6 border-y border-border">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    <p className="text-sm text-muted-foreground">{product.students}+ students enrolled</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="h-5 w-5 text-accent" />
                    <p className="text-sm text-muted-foreground">Instant access</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Quantity</label>
                  <div className="flex items-center gap-3 border border-border rounded-lg p-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-accent hover:text-accent/80"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="flex-1 text-center bg-transparent text-foreground focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-accent hover:text-accent/80"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Buttons */}
                <Button size="lg" className="w-full" onClick={handleAddToCart}>
                  Add to Cart
                </Button>

                <Button size="lg" variant="outline" className="w-full">
                  <Heart className="h-5 w-5 mr-2" />
                  Save for Later
                </Button>

                {/* Trust Badges */}
                <div className="space-y-3 text-center text-xs text-muted-foreground pt-4 border-t border-border">
                  <p>✓ 30-Day Money-Back Guarantee</p>
                  <p>✓ Lifetime Access</p>
                  <p>✓ Secure Payment</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">What People Are Saying</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="This transformed my understanding completely. The practical applications have changed my daily walk with God."
              author="Margaret Thompson"
              role="Bible Study Leader"
              rating={5}
            />
            <TestimonialCard
              quote="Apostle Godwin's insights are profound and deeply impactful. Highly recommend this to anyone seeking growth."
              author="David Martinez"
              role="Church Member"
              rating={5}
            />
            <TestimonialCard
              quote="Perfect for group discussion. Our church group loved working through this together and discussing insights."
              author="Rachel Williams"
              role="Small Group Facilitator"
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">You Might Also Like</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(productData)
              .filter(([k]) => k !== id)
              .slice(0, 3)
              .map(([key, prod]) => (
                <Link
                  key={key}
                  href={`/store/${key}`}
                  className="group rounded-lg border border-border bg-card hover:border-accent/50 hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="aspect-video bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center group-hover:from-accent/20 group-hover:to-primary/20 transition-colors">
                    <Gift className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-xs font-semibold text-accent uppercase tracking-wide">{prod.category}</p>
                    <h3 className="font-semibold text-foreground">{prod.name}</h3>
                    <p className="text-sm font-bold text-accent">${prod.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
