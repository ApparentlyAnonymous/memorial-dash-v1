import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const memorials = pgTable("memorials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  dateOfPassing: text("date_of_passing").notNull(),
  relation: text("relation").notNull(),
  profilePhoto: text("profile_photo"),
  memorialType: text("memorial_type").notNull().default("standard"),
  biography: text("biography"),
  theme: text("theme").notNull().default("classic"),
  isPublic: boolean("is_public").notNull().default(true),
  password: text("password"),
  familyOnly: boolean("family_only").notNull().default(false),
  isPublished: boolean("is_published").notNull().default(false),
  progress: integer("progress").notNull().default(15),
  totalViews: integer("total_views").notNull().default(0),
  uniqueVisitors: integer("unique_visitors").notNull().default(0),
});

export const insertMemorialSchema = createInsertSchema(memorials).omit({
  id: true,
});

export type InsertMemorial = z.infer<typeof insertMemorialSchema>;
export type Memorial = typeof memorials.$inferSelect;

export const timelineEvents = pgTable("timeline_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memorialId: varchar("memorial_id").notNull(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  description: text("description"),
  photo: text("photo"),
});

export const insertTimelineEventSchema = createInsertSchema(timelineEvents).omit({
  id: true,
});

export type InsertTimelineEvent = z.infer<typeof insertTimelineEventSchema>;
export type TimelineEvent = typeof timelineEvents.$inferSelect;

export const galleryItems = pgTable("gallery_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memorialId: varchar("memorial_id").notNull(),
  type: text("type").notNull().default("image"),
  url: text("url").notNull(),
  caption: text("caption"),
});

export const insertGalleryItemSchema = createInsertSchema(galleryItems).omit({
  id: true,
});

export type InsertGalleryItem = z.infer<typeof insertGalleryItemSchema>;
export type GalleryItem = typeof galleryItems.$inferSelect;

export const tributes = pgTable("tributes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memorialId: varchar("memorial_id").notNull(),
  senderName: text("sender_name").notNull(),
  type: text("type").notNull(),
  content: text("content"),
  giftType: text("gift_type"),
  status: text("status").notNull().default("pending"),
  createdAt: text("created_at").notNull(),
});

export const insertTributeSchema = createInsertSchema(tributes).omit({
  id: true,
});

export type InsertTribute = z.infer<typeof insertTributeSchema>;
export type Tribute = typeof tributes.$inferSelect;

export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memorialId: varchar("memorial_id").notNull(),
  description: text("description").notNull(),
  createdAt: text("created_at").notNull(),
});

export const insertActivityLogSchema = createInsertSchema(activityLogs).omit({
  id: true,
});

export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLogs.$inferSelect;
