import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Star, Users, Clock, BookOpen, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Course | Leadership School | Apostle Godwin BANTAR Ministry',
  description: 'Enroll in our leadership development course and transform your ministry.',
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CoursePage({ params }: PageProps) {
  const { id } = await params;

  // Mock course data - in production this would come from a database
  const course = {
    id,
    title: 'Foundations of Biblical Leadership',
    level: 'Beginner',
    duration: '8 weeks',
    price: 99.99,
    originalPrice: 149.99,
    rating: 5,
    reviews: 234,
    students: 345,
    instructor: 'Apostle Godwin BANTAR',
    description: 'Learn the biblical foundations that form the basis of effective spiritual leadership. This course covers essential leadership principles drawn directly from scripture.',
    details: 'This comprehensive course equips you with the foundational knowledge needed to lead effectively in any spiritual context. You\'ll study biblical examples of leadership, learn key principles from both Old and New Testament, and discover how to apply these timeless truths to modern ministry.',
    modules: [
      { title: 'Introduction to Biblical Leadership', lessons: 4 },
      { title: 'Old Testament Leadership Models', lessons: 6 },
      { title: 'New Testament Leadership Principles', lessons: 5 },
      { title: 'Character and Integrity in Leadership', lessons: 4 },
      { title: 'Emotional Intelligence for Leaders', lessons: 5 },
      { title: 'Building Your Leadership Vision', lessons: 4 },
    ],
    learningOutcomes: [
      'Understand core biblical leadership principles',
      'Apply scripture to real-world leadership situations',
      'Develop a personal leadership philosophy',
      'Build stronger relationships with those you lead',
      'Create a vision that inspires and motivates',
      'Lead with integrity and biblical values',
    ],
    requirements: [
      'Basic understanding of the Bible',
      'Commitment to complete all course modules',
      'Access to a computer and internet connection',
      'Open heart to applying what you learn',
    ],
  };

  return (
    <>
      {/* Course Header */}
      <section className="w-full py-12 sm:py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/school" className="hover:text-foreground">School</Link>
            <span>/</span>
            <span className="text-foreground">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Course Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center px-3 py-1 rounded-full border border-accent/30 bg-accent/10 mb-2">
                  <span className="text-xs font-semibold text-accent">{course.level}</span>
                </div>
                <h1 className="text-4xl font-bold text-foreground">{course.title}</h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {Array.from({ length: course.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {course.reviews} reviews • {course.students} students enrolled
                </span>
              </div>

              {/* Course Description */}
              <p className="text-lg text-muted-foreground leading-relaxed">
                {course.description}
              </p>

              {/* Key Info */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Modules</p>
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    {course.modules.length}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Students</p>
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {course.students}
                  </p>
                </div>
              </div>

              {/* Learning Outcomes */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">What You'll Learn</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.learningOutcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Modules */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">Course Modules</h2>
                <div className="space-y-3">
                  {course.modules.map((module, i) => (
                    <div key={i} className="rounded-lg border border-border bg-card p-4 flex items-between justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{module.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{module.lessons} lessons</p>
                      </div>
                      <div className="text-accent">→</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">Requirements</h2>
                <ul className="space-y-2">
                  {course.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Details */}
              <div className="space-y-4 py-6 border-y border-border">
                <h2 className="text-2xl font-bold text-foreground">About This Course</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {course.details}
                </p>
              </div>

              {/* Instructor */}
              <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">Your Instructor</h3>
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                    <Users className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{course.instructor}</p>
                    <p className="text-sm text-accent mt-1">Founder & Senior Pastor</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      With decades of experience in ministry, Apostle Godwin brings practical wisdom and prophetic insight to every teaching.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Pricing Card */}
              <div className="rounded-lg border-2 border-border bg-card p-6 space-y-6 sticky top-24">
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-foreground">
                      ${course.price}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      ${course.originalPrice}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded inline-block">
                    Save {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                  </span>
                </div>

                <Button size="lg" className="w-full" asChild>
                  <Link href="/contact">Enroll Now</Link>
                </Button>

                <Button size="lg" variant="outline" className="w-full" asChild>
                  <Link href="/contact">Request More Info</Link>
                </Button>

                {/* Benefits */}
                <div className="space-y-3 border-t border-border pt-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Lifetime access to materials</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Certificate of completion</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">Email support included</span>
                  </div>
                </div>
              </div>

              {/* Student Testimonial */}
              <div className="rounded-lg border border-border bg-card p-6 space-y-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground italic">
                  "This course exceeded my expectations. The teaching is clear and the principles are immediately applicable."
                </p>
                <div>
                  <p className="font-semibold text-foreground text-sm">Samuel K.</p>
                  <p className="text-xs text-accent">Church Leader</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      <section className="w-full py-16 sm:py-24 bg-card border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">More Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[2, 3, 4].map((courseId) => (
              <Link key={courseId} href={`/school/${courseId}`}>
                <div className="rounded-lg border border-border bg-background hover:border-accent hover:shadow-lg transition-all overflow-hidden group cursor-pointer h-full">
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent">
                      Intermediate
                    </span>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                      Related Course {courseId}
                    </h3>
                    <p className="text-sm text-muted-foreground">Learn essential skills for spiritual leadership</p>
                  </div>
                  <div className="p-6 border-t border-border text-sm text-muted-foreground">
                    10 weeks • 156 students
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
