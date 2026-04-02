'use client';

import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function SchoolPage() {
  const courses = useQuery(api.queries.getCourses);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Leadership School"
        subtitle="Develop Excellence"
        description="Transform into the leader God has called you to be. Our comprehensive program equips you with biblical knowledge, practical skills, and spiritual maturity."
        dark
      />

      {/* Overview Section */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Our Leadership School</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The BANTAR Leadership School is a premier institution dedicated to developing world-class spiritual and professional leaders. Our programs combine biblical principles with practical wisdom to equip leaders for impact.
                </p>
              </div>

              <ul className="space-y-3">
                {[
                  'Comprehensive biblical and leadership curriculum',
                  'Mentorship from experienced ministry leaders',
                  'Flexible online and in-person learning options',
                  'Networking with leaders from around the world',
                  'Certification upon program completion',
                  'Lifetime access to course materials',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" asChild>
                <Link href="#courses">Explore Courses</Link>
              </Button>
            </div>

            <div className="rounded-lg overflow-hidden border-4 border-accent/20 bg-muted aspect-square">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop"
                alt="Leadership School"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { metric: '500+', label: 'Graduates' },
              { metric: '15+', label: 'Courses' },
              { metric: '98%', label: 'Satisfaction' },
              { metric: '45+', label: 'Nations' },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="text-4xl sm:text-5xl font-bold text-accent">{stat.metric}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Why Choose Our School</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              title="Expert Curriculum"
              description="Courses developed by experienced ministry leaders and theologians."
            />
            <FeatureCard
              title="Community Support"
              description="Learn alongside passionate leaders from around the world."
            />
            <FeatureCard
              title="Recognized Certification"
              description="Earn credentials recognized by churches and organizations globally."
            />
            <FeatureCard
              title="Global Network"
              description="Access a worldwide network of alumni and leadership resources."
            />
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="w-full py-16 sm:py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Our Courses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our diverse selection of leadership development courses.
            </p>
          </div>

          {courses === undefined ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No courses available right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course._id}
                  className="rounded-lg border border-border bg-background hover:border-accent/50 hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="bg-gradient-to-r from-accent/10 to-primary/10 px-6 py-4 border-b border-border">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">{course.level}</p>
                        <h3 className="font-semibold text-foreground text-sm">{course.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-muted-foreground">{course.description}</p>

                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-border text-sm">
                      <div>
                        <p className="text-muted-foreground text-xs">Duration</p>
                        <p className="font-semibold text-foreground">{course.duration}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Enrolled</p>
                        <p className="font-semibold text-foreground">{course.students}</p>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full" asChild>
                      <Link href={`/school/${course._id}`}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 sm:py-24 bg-background border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Graduate Testimonials</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: 'The Leadership School transformed my understanding of biblical leadership. I now lead with greater confidence and clarity.',
                author: 'Pastor James T.',
                role: 'Church Planter',
              },
              {
                quote: 'This program equipped me with practical skills and spiritual maturity needed to mentor others effectively.',
                author: 'Dr. Susan M.',
                role: 'Senior Pastor',
              },
              {
                quote: 'I gained not just knowledge but a global network of leaders committed to God\'s purpose. Life-changing experience!',
                author: 'David K.',
                role: 'Business Leader',
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="rounded-lg border border-border bg-card p-6 space-y-4">
                <p className="text-foreground leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-accent">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment CTA */}
      <section className="w-full py-16 sm:py-24 bg-card">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border-2 border-accent/30 bg-gradient-to-r from-primary/10 to-accent/10 p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Ready to Lead?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Enroll in our Leadership School and unlock your potential to impact lives and build God's kingdom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#courses">Browse Courses</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
