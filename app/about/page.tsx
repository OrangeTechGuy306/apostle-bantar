import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';

export const metadata = {
  title: 'About Us | Apostle Godwin BANTAR Ministry',
  description: 'Learn about our ministry, mission, vision, and the spiritual journey of Apostle Godwin BANTAR.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="About Our Ministry"
        subtitle="Our Story"
        description="Discover the vision, mission, and heart behind Apostle Godwin BANTAR Ministry."
        dark
      />

      {/* Ministry History */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="aspect-square rounded-lg overflow-hidden border-4 border-accent/20 bg-muted">
                <img
                  src="/apostle2.png"
                  alt="Apostle Godwin BANTAR Ministry History"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Journey</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                The Apostle Godwin BANTAR Ministry was founded with a simple yet powerful vision: to empower believers to experience God's transformative love and purpose. Over the years, we&apos;ve grown from a small community to a thriving global ministry touching thousands of lives.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our foundation is built on genuine faith, biblical truth, and a commitment to serving others. We believe that every person has the potential to achieve greatness when aligned with God&apos;s purpose.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a vision has become a movement, reaching individuals across continents and creating lasting spiritual transformations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="w-full py-16 sm:py-24 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Mission, Vision & Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The core principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              title="Our Mission"
              description="To spread God's word, empower spiritual leaders, and create communities where faith transforms lives and shapes nations."
              variant="featured"
            />
            <FeatureCard
              title="Our Vision"
              description="A world where believers experience authentic spiritual growth, live purposefully, and positively impact their communities."
              variant="featured"
            />
            <FeatureCard
              title="Our Values"
              description="Integrity, excellence, compassion, and unwavering commitment to biblical truth in all we do."
              variant="featured"
            />
          </div>
        </div>
      </section>

      {/* Apostle Biography */}
      <section className="w-full py-16 sm:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Apostle Godwin BANTAR</h2>
              <p className="text-lg text-accent font-semibold">Founder & Senior Pastor</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Apostle Godwin BANTAR is a renowned spiritual leader with a passionate calling to minister God&apos;s word and empower believers for excellence. With decades of ministerial experience, he has established himself as a prophet, teacher, and mentor to thousands.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Through his prophetic insight, biblical knowledge, and compassionate heart, Apostle Godwin has helped individuals discover their divine purpose and overcome life&apos;s challenges. His teachings emphasize spiritual growth, leadership development, and community transformation.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  As the founder of the Leadership School and architect of various ministry programs, he continues to invest in developing the next generation of spiritual leaders and changemakers.
                </p>
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-foreground text-lg">Key Achievements:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1.5">✓</span>
                      <span>Founded the BANTAR Leadership School with hundreds of graduates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1.5">✓</span>
                      <span>Established a thriving prayer ministry touching thousands of lives</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1.5">✓</span>
                      <span>Mentored and spiritually developed numerous leaders and entrepreneurs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent mt-1.5">✓</span>
                      <span>Published teachings and spiritual resources reaching global audiences</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="sticky top-24 space-y-6">
                  <div className="rounded-lg overflow-hidden border-4 border-accent/20 bg-muted">
                    <img
                      src="/apostle.png"
                      alt="Apostle Godwin BANTAR"
                      className="w-full h-full object-cover aspect-[3/4]"
                    />
                  </div>
                  <div className="bg-card rounded-lg border border-border p-6 space-y-3">
                    <p className="font-semibold text-foreground">Quick Facts</p>
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div>
                        <p className="font-semibold text-foreground">Experience</p>
                        <p>40+ years in ministry</p>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Specialty</p>
                        <p>Prophetic ministry & Leadership development</p>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Passion</p>
                        <p>Empowering believers and building leaders</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="w-full py-16 sm:py-24 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Ministry Moments</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A glimpse into our community, events, and the impact of our ministry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: '/apostle.png', alt: 'Apostle BANTAR Preaching' },
              { src: '/apostle2.png', alt: 'Apostle BANTAR in Session' },
              { src: '/apostle3.png', alt: 'Apostle BANTAR with Community' },
              { src: '/logo.png', alt: 'Apostle BANTAR Ministry Logo' },
              { src: '/apostle.png', alt: 'Apostle BANTAR Healing Session' },
              { src: '/apostle2.png', alt: 'Apostle BANTAR Teaching' },
              { src: '/apostle3.png', alt: 'Ministry Event' },
              { src: '/logo.png', alt: 'Global Impact' },
            ].map((item, i) => (
              <div key={i} className="rounded-lg overflow-hidden border border-border bg-muted hover:shadow-lg transition-shadow aspect-square">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
