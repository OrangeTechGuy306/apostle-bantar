'use client';

import { HeroSection } from '@/components/hero-section';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Gift, ShoppingCart, Star } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function StorePage() {
  const categories = ['All', 'Books', 'Teachings', 'Digital'];
  
  const products = useQuery(api.queries.getStoreItems);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Spiritual Resources Store"
        subtitle="Books & Teachings"
        description="Browse our collection of books, teachings, and materials to deepen your spiritual journey and personal growth."
        dark
      />

      {/* Store Section */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={cat === 'All' ? 'default' : 'outline'}
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          {products === undefined ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No products found in the store.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link key={product._id} href={`/store/${product._id}`}>
                  <div className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg transition-all hover:border-accent group cursor-pointer h-full flex flex-col">
                    {/* Product Image */}
                    <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                      <Gift className="h-12 w-12 text-muted-foreground group-hover:scale-110 transition-transform" />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 p-4 space-y-3 flex flex-col">
                      <div>
                        <p className="text-xs text-accent font-semibold mb-1">{product.category}</p>
                        <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                          {product.title}
                        </h3>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        <div className="flex gap-0.5">
                          {Array.from({ length: product.rating || 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3 w-3 fill-accent text-accent"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          ({product.reviews || 0})
                        </span>
                      </div>

                      {/* Price and Button */}
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <span className="font-bold text-lg text-foreground">
                          ${product.price}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-accent hover:text-accent/80"
                        >
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More */}
          <div className="mt-12 flex justify-center">
            <Button variant="outline">Load More Products</Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                <ShoppingCart className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Secure Checkout</h3>
              <p className="text-sm text-muted-foreground">
                Safe and encrypted payment processing for your peace of mind.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                <Gift className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">
                Free shipping on orders over $50. Standard delivery included.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                <Star className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">30-Day Guarantee</h3>
              <p className="text-sm text-muted-foreground">
                Not satisfied? Full refund within 30 days, no questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Stay Updated</h2>
          <p className="text-muted-foreground">
            Subscribe to our newsletter for new releases, exclusive offers, and spiritual insights.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </>
  );
}
