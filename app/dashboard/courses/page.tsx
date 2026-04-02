'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { BookOpen, Play, Clock, Award } from 'lucide-react';

export default function CoursesPage() {
  const courses = [
    { id: 1, title: 'Foundations of Biblical Leadership', progress: 65, lessons: '8 of 12', duration: '2h 30m', instructor: 'Apostle Godwin BANTAR', status: 'In Progress' },
    { id: 2, title: 'Prayer & Intercession Mastery', progress: 40, lessons: '4 of 10', duration: '1h 45m', instructor: 'Pastor James', status: 'In Progress' },
    { id: 3, title: 'Prophetic Ministry Essentials', progress: 100, lessons: '8 of 8', duration: '3h 20m', instructor: 'Apostle Godwin BANTAR', status: 'Completed' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <main className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Courses</h1>
            <p className="text-muted-foreground mt-1">Continue learning from where you left off</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{courses.length}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Courses</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">68%</div>
                <p className="text-sm text-muted-foreground mt-1">Avg. Progress</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">1</div>
                <p className="text-sm text-muted-foreground mt-1">Certificates</p>
              </Card>
            </div>

            {/* Courses List */}
            <div className="space-y-4">
              {courses.map((course) => (
                <Card key={course.id} className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    {/* Course Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="h-6 w-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-foreground">{course.title}</h3>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                              course.status === 'Completed' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {course.status}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{course.lessons} lessons</span>
                          <span className="text-sm font-semibold text-accent">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-border rounded-full h-2">
                          <div
                            className="bg-accent h-2 rounded-full transition-all"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Course Stats */}
                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Award className="h-4 w-4" />
                          {course.status === 'Completed' ? 'Certificate earned' : 'Certificate available'}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <Button asChild>
                      <Link href={`/school/${course.id}`}>
                        <Play className="h-4 w-4 mr-2" />
                        {course.status === 'Completed' ? 'Review' : 'Continue'}
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Explore More */}
            <Card className="p-8 text-center space-y-4 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
              <h3 className="text-xl font-semibold text-foreground">Ready to learn something new?</h3>
              <p className="text-muted-foreground">Explore our full Leadership School catalog</p>
              <Button asChild>
                <Link href="/school">Browse All Courses</Link>
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
