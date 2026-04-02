'use client';

import { AdminSidebar } from '@/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Search, Users, Eye, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function AdminCoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const courses = useQuery(api.queries.getCourses);

  const filteredCourses = courses?.filter(
    (course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.level.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Manage Courses</h1>
              <p className="text-muted-foreground mt-1">View and manage all leadership courses</p>
            </div>
            <Button asChild>
              <a href="/admin/courses/new">Create Course</a>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{courses?.length || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Courses</p>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-3xl font-bold text-accent">{courses?.reduce((sum, c) => sum + (c.students || 0), 0) || 0}</div>
                <p className="text-sm text-muted-foreground mt-1">Total Enrolled</p>
              </Card>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses by title or level..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Courses Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Course Title</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Level</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Duration</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Students</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses === undefined ? (
                      <tr><td colSpan={5} className="text-center py-8">Loading courses...</td></tr>
                    ) : filteredCourses.length === 0 ? (
                      <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No courses found.</td></tr>
                    ) : (
                      filteredCourses.map((course) => (
                        <tr key={course._id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-start gap-3">
                              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                                <BookOpen className="h-5 w-5 text-accent" />
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-foreground">{course.title}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">{course.level}</td>
                          <td className="px-6 py-4 font-semibold text-foreground">{course.duration}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="h-4 w-4" />
                              {course.students}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
