'use client';

import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function PrayerRequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createPrayerRequest = useMutation(api.mutations.createPrayerRequest);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const request = formData.get('request') as string;
    const isPublic = formData.get('confidential') !== 'on'; // if confidential is checked, it's NOT public

    try {
      await createPrayerRequest({
        name: `${firstName} ${lastName}`,
        email,
        request,
        isPublic,
      });

      setSubmitted(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Failed to submit prayer request:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Prayer Requests"
        subtitle="Share Your Prayer Needs"
        description="Submit your prayer requests and join thousands receiving intercession support from our faith community."
        dark
      />

      {/* Main Content */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border p-8 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Submit Your Prayer Request</h2>
                  <p className="text-muted-foreground">
                    Share what&apos;s on your heart. Our dedicated prayer team will intercede on your behalf.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground" htmlFor="firstName">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="Your first name"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground" htmlFor="lastName">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        placeholder="Your last name"
                        className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="category">
                      Prayer Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      defaultValue="healing"
                    >
                      <option value="healing">Healing & Health</option>
                      <option value="guidance">Guidance & Direction</option>
                      <option value="family">Family & Relationships</option>
                      <option value="financial">Financial & Work</option>
                      <option value="spiritual">Spiritual Growth</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground" htmlFor="request">
                      Your Prayer Request
                    </label>
                    <textarea
                      id="request"
                      name="request"
                      placeholder="Share your prayer request in as much detail as you're comfortable with..."
                      rows={6}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="confidential"
                      name="confidential"
                      type="checkbox"
                      className="mt-1"
                      defaultChecked
                    />
                    <label htmlFor="confidential" className="text-sm text-muted-foreground">
                      Keep this prayer request confidential and share only with our prayer team
                    </label>
                  </div>

                  {submitted && (
                    <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-500">
                      Thank you for your submission. Our prayer team will intercede for you.
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Prayer Request'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <FeatureCard
                  title="Confidential"
                  description="Your requests are handled with care and discretion by our prayer team."
                />
                <FeatureCard
                  title="Community Support"
                  description="Join thousands of believers receiving prayer support and intercession."
                />
                <FeatureCard
                  title="24/7 Prayers"
                  description="Our prayer team intercedes around the clock for all submitted requests."
                />
              </div>

              <div className="bg-accent/10 rounded-lg border border-accent/30 p-6 space-y-4">
                <p className="font-semibold text-foreground">Did You Know?</p>
                <p className="text-sm text-muted-foreground">
                  &quot;The prayer of a righteous person is powerful and effective.&quot; - James 5:16
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How Prayer Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our prayer process is simple, compassionate, and results-oriented.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Submit', description: 'Share your prayer request with us.' },
              { step: '2', title: 'Receive', description: 'Our team acknowledges and categorizes your request.' },
              { step: '3', title: 'Pray', description: 'Our prayer warriors intercede for you daily.' },
              { step: '4', title: 'Believe', description: 'Trust in God&apos;s power and perfect timing.' },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-3">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-accent text-accent-foreground font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
