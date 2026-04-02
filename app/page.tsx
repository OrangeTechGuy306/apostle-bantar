'use client';

import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';
import { TestimonialCard } from '@/components/testimonial-card';
import { BookOpen, Gift, Lightbulb, Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';

export default function HomePage() {
  const storeItems = useQuery(api.queries.getStoreItems);
  const testimonials = useQuery(api.queries.getTestimonials);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        subtitle="Welcome to Our Community"
        title="Apostle Godwin BANTAR Ministry"
        description="Empowering lives through faith, spiritual growth, and transformative leadership education. Join thousands of believers on their journey to spiritual excellence."
        primaryCta={{ label: 'Explore Our Programs', href: '#programs' }}
        secondaryCta={{ label: 'Learn More', href: '/about' }}
        dark
      />

      {/* Programs Section */}
      <section id="programs" className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Our Programs & Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover various ways to grow spiritually and connect with our faith community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              iconName="book"
              title="Leadership School"
              description="Comprehensive training program designed to develop spiritual leaders and equip them with biblical knowledge."
              cta={{ label: 'Explore Courses', href: '/school' }}
            />
            <FeatureCard
              iconName="heart"
              title="Prayer Ministry"
              description="Submit prayer requests and receive intercession support from our dedicated prayer team."
              cta={{ label: 'Request Prayer', href: '/prayer-request' }}
            />
            <FeatureCard
              iconName="users"
              title="Community Fellowship"
              description="Join our vibrant community of believers for worship, learning, and spiritual connection."
              cta={{ label: 'Get Involved', href: '/contact' }}
            />
            <FeatureCard
              iconName="gift"
              title="Store & Resources"
              description="Access books, teachings, and resources to deepen your spiritual understanding and growth."
              cta={{ label: 'Browse Store', href: '/store' }}
            />
            <FeatureCard
              iconName="lightbulb"
              title="Spiritual Insights"
              description="Receive daily devotionals and teachings to inspire and strengthen your faith journey."
              cta={{ label: 'Read More', href: '#' }}
            />
            <FeatureCard
              iconName="message"
              title="Contact Us"
              description="Get in touch with our team for inquiries, partnerships, or general information."
              cta={{ label: 'Send Message', href: '/contact' }}
            />
          </div>
        </div>
      </section>

      {/* About Apostle Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <span className="text-sm font-semibold text-accent">About The Ministry</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
                  Apostle Godwin BANTAR
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                With years of dedicated service to God and His people, Apostle Godwin BANTAR has established a ministry focused on spiritual transformation and community development. His vision is to empower believers to reach their full potential in Christ.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through prophetic ministry, teaching, and pastoral care, the ministry has touched thousands of lives, creating a thriving community committed to biblical truth and spiritual excellence.
              </p>
              <Button asChild>
                <Link href="/about">Learn Full Biography</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden border-4 border-accent/20 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                  alt="Apostle Godwin BANTAR"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Preview Section */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Spiritual Resources Store</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore books, courses, and teachings to deepen your spiritual journey and personal growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {storeItems === undefined ? (
              <div className="col-span-full flex items-center justify-center py-10">
                <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
              </div>
            ) : storeItems.length === 0 ? (
              <div className="col-span-full text-center text-muted-foreground">No items available.</div>
            ) : (
              storeItems.slice(0, 4).map((item) => {
                const getIcon = () => {
                  switch (item.iconName) {
                    case 'book':
                      return <BookOpen className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />;
                    case 'gift':
                      return <Gift className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />;
                    case 'lightbulb':
                      return <Lightbulb className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />;
                    case 'heart':
                      return <Heart className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />;
                    default:
                      return <BookOpen className="h-12 w-12 text-accent/40 group-hover:text-accent/60 transition-colors" />;
                  }
                };
                return (
                  <div key={item._id} className="group rounded-lg overflow-hidden border border-border bg-card hover:shadow-lg hover:border-accent/50 transition-all">
                    <div className="aspect-square bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center group-hover:from-accent/20 group-hover:to-primary/20 transition-colors">
                      {getIcon()}
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="font-semibold text-foreground text-sm line-clamp-2">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.category || 'Transform your journey'}</p>
                      <p className="text-sm font-bold text-accent">${item.price}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="text-center">
            <Button variant="outline" asChild>
              <Link href="/store">Explore Full Store</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 sm:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Testimonies of Faith</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from members of our community about their spiritual transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials === undefined ? (
              <div className="col-span-full flex items-center justify-center py-10">
                <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
              </div>
            ) : testimonials.length === 0 ? (
              <div className="col-span-full text-center text-muted-foreground">No testimonies yet.</div>
            ) : (
              testimonials.slice(0, 3).map((t) => (
                <TestimonialCard
                  key={t._id}
                  quote={t.quote}
                  author={t.author}
                  role={t.role}
                  rating={t.rating}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border-2 border-accent/30 bg-gradient-to-r from-primary/10 to-accent/10 p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Become a Partner</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join our mission to spread God&apos;s word and impact lives globally. Your partnership makes a real difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/partnership">Learn About Partnership</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
