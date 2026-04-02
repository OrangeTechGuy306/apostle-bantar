import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createPrayerRequest = mutation({
  args: {
    name: v.string(),
    email: v.optional(v.string()),
    request: v.string(),
    isPublic: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = (await getAuthUserId(ctx)) ?? undefined;
    const id = await ctx.db.insert("prayerRequests", {
      ...args,
      userId,
      status: "pending",
      createdAt: Date.now(),
    });
    return id;
  },
});

export const updatePrayerStatus = mutation({
  args: {
    id: v.id("prayerRequests"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});

export const createContact = mutation({
  args: {
    type: v.string(),
    name: v.string(),
    email: v.string(),
    message: v.string(),
    level: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = (await getAuthUserId(ctx)) ?? undefined;
    const id = await ctx.db.insert("contacts", {
      ...args,
      userId,
      createdAt: Date.now(),
    });
    return id;
  },
});

export const createPartnership = mutation({
  args: {
    userId: v.id("users"),
    level: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if partnership already exists
    const existing = await ctx.db
      .query("partnerships")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        level: args.level,
        status: "active",
        lastContribution: Date.now(),
      });
      return existing._id;
    }

    return await ctx.db.insert("partnerships", {
      userId: args.userId,
      level: args.level,
      status: "active",
      startDate: Date.now(),
      lastContribution: Date.now(),
    });
  },
});

export const updateUserRole = mutation({
  args: {
    userId: v.id("users"),
    role: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.userId, { role: args.role });
  },
});

export const seedMockData = mutation({
  args: {},
  handler: async (ctx) => {
    // Prevent re-seeding if data exists
    const existingCourses = await ctx.db.query("courses").first();
    if (existingCourses) return "Already seeded";

    const courses = [
      { title: 'Foundations of Spiritual Leadership', level: 'Beginner', duration: '8 weeks', students: 245, description: 'Master the foundational principles of spiritual leadership and biblical foundations.' },
      { title: 'Prophetic Ministry Intensive', level: 'Intermediate', duration: '12 weeks', students: 156, description: 'Learn to recognize, understand, and operate in prophetic ministry.' },
      { title: 'Church Planting & Growth', level: 'Advanced', duration: '16 weeks', students: 89, description: 'Strategic framework for starting and growing thriving churches.' },
    ];
    
    for (const course of courses) {
      await ctx.db.insert("courses", course);
    }

    const testimonials = [
      { quote: 'The Leadership School transformed my understanding of biblical leadership.', author: 'Pastor James T.', role: 'Church Planter', rating: 5 },
      { quote: 'This program equipped me with practical skills and spiritual maturity.', author: 'Dr. Susan M.', role: 'Senior Pastor', rating: 5 },
    ];

    for (const t of testimonials) {
      await ctx.db.insert("testimonials", t);
    }

    const storeItems = [
      { title: 'The Foundation of Faith', category: 'Books', price: 29.99, description: 'A comprehensive guide.', iconName: 'book', featured: true, rating: 5, reviews: 234 },
      { title: 'Leadership Excellence Series', category: 'Teachings', price: 49.99, description: 'Complete series on developing spiritual leadership.', iconName: 'book', featured: true, rating: 5, reviews: 156 }
    ];

    for (const item of storeItems) {
      await ctx.db.insert("storeItems", item);
    }

    return "Seeded successfully";
  },
});
