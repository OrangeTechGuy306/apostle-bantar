import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Partnership | Apostle Godwin BANTAR Ministry',
  description: 'Become a partner with us and support our mission to spread God\'s word and impact lives globally.',
};

export default function PartnershipPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Partner With Us"
        subtitle="Make a Global Impact"
        description="Join our mission to transform lives and spread God's word. Your partnership creates lasting change."
        primaryCta={{ label: 'Become a Partner', href: '#benefits' }}
        dark
      />

      {/* Benefits Section */}
      <section id="benefits" className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Partnership Benefits</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              When you partner with us, you&apos;re investing in spiritual transformation and community impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              title="Spiritual Impact"
              description="Directly impact the spiritual growth and transformation of thousands worldwide."
            />
            <FeatureCard
              title="Global Reach"
              description="Your partnership helps extend our ministry to nations across the world."
            />
            <FeatureCard
              title="Community"
              description="Join a network of partners united in spreading God's word and purpose."
            />
            <FeatureCard
              title="Growth"
              description="Be part of a movement that continues to grow and transform lives."
            />
          </div>
        </div>
      </section>

      {/* Partnership Levels */}
      <section className="w-full py-16 sm:py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Partnership Levels</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the level of partnership that aligns with your capacity and vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Bronze Level */}
            <div className="rounded-lg border-2 border-border bg-background p-8 space-y-6 hover:border-accent transition-colors">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Bronze Partner</h3>
                <p className="text-accent font-semibold mt-1">Monthly Contribution: $50+</p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Monthly ministry newsletters</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Prayer updates and testimonies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Partnership certificate</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Exclusive online resources</span>
                </li>
              </ul>

              <Button className="w-full" asChild>
                <Link href="/contact?level=bronze">Get Started</Link>
              </Button>
            </div>

            {/* Silver Level */}
            <div className="rounded-lg border-2 border-accent bg-gradient-to-br from-accent/10 to-transparent p-8 space-y-6 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-block px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                Most Popular
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground">Silver Partner</h3>
                <p className="text-accent font-semibold mt-1">Monthly Contribution: $250+</p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">All Bronze benefits</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Monthly prayer & impact call</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Exclusive teachings & materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Recognition in ministry</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Quarterly impact report</span>
                </li>
              </ul>

              <Button className="w-full" asChild>
                <Link href="/contact?level=silver">Join Now</Link>
              </Button>
            </div>

            {/* Gold Level */}
            <div className="rounded-lg border-2 border-border bg-background p-8 space-y-6 hover:border-accent transition-colors">
              <div>
                <h3 className="text-2xl font-bold text-foreground">Gold Partner</h3>
                <p className="text-accent font-semibold mt-1">Monthly Contribution: $1,000+</p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">All Silver benefits</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Personal partnership meeting with leadership</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Custom impact projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">VIP event invitations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-muted-foreground">Dedicated partnership support</span>
                </li>
              </ul>

              <Button className="w-full" asChild>
                <Link href="/contact?level=gold">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How Partnership Works */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How Partnership Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-accent-foreground">
                    <span className="text-lg font-bold">1</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">Choose Your Level</h3>
                  <p className="mt-1 text-muted-foreground">Select a partnership level that matches your commitment and capacity.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-accent-foreground">
                    <span className="text-lg font-bold">2</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">Set Up Support</h3>
                  <p className="mt-1 text-muted-foreground">Establish your monthly contribution through your preferred payment method.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-accent-foreground">
                    <span className="text-lg font-bold">3</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">Receive Updates</h3>
                  <p className="mt-1 text-muted-foreground">Get regular reports on how your partnership is creating impact.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-accent-foreground">
                    <span className="text-lg font-bold">4</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">Celebrate Impact</h3>
                  <p className="mt-1 text-muted-foreground">Celebrate the lives transformed and ministries established through partnership.</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-8 space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Where Does Your Partnership Go?</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Leadership School Operations</span>
                  <span className="font-semibold text-foreground">30%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '30%' }} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-muted-foreground">Prayer Ministry & Outreach</span>
                  <span className="font-semibold text-foreground">25%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '25%' }} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-muted-foreground">Community Programs</span>
                  <span className="font-semibold text-foreground">25%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '25%' }} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-muted-foreground">Global Expansion</span>
                  <span className="font-semibold text-foreground">20%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '20%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">Ready to Make a Difference?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Join thousands of partners invested in spreading God's word and transforming lives around the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" asChild>
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button variant="outline" asChild className="border-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/about">Learn More About Our Vision</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
