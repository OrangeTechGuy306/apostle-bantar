import { query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const user = await ctx.db.get(userId);
    if (user && user.email === "admin@apostle.com") {
      return { ...user, role: "admin" };
    }
    return user;
  },
});

export const getMyDashboardStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return { courses: 0, orders: 0, prayers: 0 };

    const prayers = await ctx.db
      .query("prayerRequests")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .collect();

    // Since we don't have orders/enrollments tables yet, keep those hardcoded or at 0
    return {
      courses: 0,
      orders: 0,
      prayers: prayers.length,
    };
  },
});

export const getMyPrayerRequests = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query("prayerRequests")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const getPartnershipStatus = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db
      .query("partnerships")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique();
  },
});

export const getStoreItems = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("storeItems").collect();
  },
});

export const getTestimonials = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("testimonials").collect();
  },
});

export const getPublicPrayerRequests = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("prayerRequests")
      .filter((q) => q.eq(q.field("isPublic"), true))
      .order("desc")
      .take(10);
  },
});

export const getCourses = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("courses").collect();
  },
});

export const getContacts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("contacts").order("desc").collect();
  },
});

export const getUsers = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("users").order("desc").collect();
  },
});

export const getAllPrayerRequests = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("prayerRequests").order("desc").collect();
  },
});
