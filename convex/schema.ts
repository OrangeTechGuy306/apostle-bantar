import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,
  users: defineTable({
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    email: v.optional(v.string()),
    role: v.optional(v.string()), // "admin" or "user"
    emailVerificationTime: v.optional(v.number()),
    phone: v.optional(v.string()),
    phoneVerificationTime: v.optional(v.number()),
    isAnonymous: v.optional(v.boolean()),
  }).index("by_email", ["email"]),
  prayerRequests: defineTable({
    userId: v.optional(v.id("users")),
    name: v.string(),
    email: v.optional(v.string()),
    request: v.string(),
    isPublic: v.boolean(),
    status: v.optional(v.string()), // e.g. "pending", "prayed"
    createdAt: v.number(),
  }).index("by_userId", ["userId"]),
  storeItems: defineTable({
    title: v.string(),
    price: v.number(),
    description: v.string(),
    iconName: v.string(),
    featured: v.boolean(),
    category: v.optional(v.string()),
    rating: v.optional(v.number()),
    reviews: v.optional(v.number()),
  }),
  testimonials: defineTable({
    author: v.string(),
    role: v.string(),
    quote: v.string(),
    rating: v.number(),
  }),
  courses: defineTable({
    title: v.string(),
    level: v.string(),
    duration: v.string(),
    students: v.number(),
    description: v.string(),
  }),
  contacts: defineTable({
    userId: v.optional(v.id("users")),
    type: v.string(), // e.g. "contact" or "partnership"
    name: v.string(),
    email: v.string(),
    message: v.string(),
    level: v.optional(v.string()), // for partnership inquiries
    createdAt: v.number(),
  }).index("by_userId", ["userId"]),
  partnerships: defineTable({
    userId: v.id("users"),
    level: v.string(), // bronze, silver, gold
    status: v.string(), // active, inactive, pending
    startDate: v.number(),
    lastContribution: v.optional(v.number()),
  }).index("by_userId", ["userId"]),
});
