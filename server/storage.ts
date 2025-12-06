import {
  type User,
  type InsertUser,
  type Memorial,
  type InsertMemorial,
  type TimelineEvent,
  type InsertTimelineEvent,
  type GalleryItem,
  type InsertGalleryItem,
  type Tribute,
  type InsertTribute,
  type ActivityLog,
  type InsertActivityLog,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getMemorials(): Promise<Memorial[]>;
  getMemorial(id: string): Promise<Memorial | undefined>;
  createMemorial(memorial: InsertMemorial): Promise<Memorial>;
  updateMemorial(id: string, memorial: Partial<InsertMemorial>): Promise<Memorial | undefined>;
  deleteMemorial(id: string): Promise<boolean>;

  getTimelineEvents(memorialId: string): Promise<TimelineEvent[]>;
  getTimelineEvent(id: string): Promise<TimelineEvent | undefined>;
  createTimelineEvent(event: InsertTimelineEvent): Promise<TimelineEvent>;
  updateTimelineEvent(id: string, event: Partial<InsertTimelineEvent>): Promise<TimelineEvent | undefined>;
  deleteTimelineEvent(id: string): Promise<boolean>;

  getGalleryItems(memorialId: string): Promise<GalleryItem[]>;
  getGalleryItem(id: string): Promise<GalleryItem | undefined>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  updateGalleryItem(id: string, item: Partial<InsertGalleryItem>): Promise<GalleryItem | undefined>;
  deleteGalleryItem(id: string): Promise<boolean>;

  getTributes(memorialId: string): Promise<Tribute[]>;
  getTribute(id: string): Promise<Tribute | undefined>;
  createTribute(tribute: InsertTribute): Promise<Tribute>;
  updateTribute(id: string, tribute: Partial<InsertTribute>): Promise<Tribute | undefined>;
  deleteTribute(id: string): Promise<boolean>;

  getActivityLogs(memorialId: string): Promise<ActivityLog[]>;
  createActivityLog(log: InsertActivityLog): Promise<ActivityLog>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private memorials: Map<string, Memorial>;
  private timelineEvents: Map<string, TimelineEvent>;
  private galleryItems: Map<string, GalleryItem>;
  private tributes: Map<string, Tribute>;
  private activityLogs: Map<string, ActivityLog>;

  constructor() {
    this.users = new Map();
    this.memorials = new Map();
    this.timelineEvents = new Map();
    this.galleryItems = new Map();
    this.tributes = new Map();
    this.activityLogs = new Map();

    this.seedData();
  }

  private seedData() {
    const memorials: Memorial[] = [
      {
        id: "1",
        fullName: "Dorothy Lane",
        dateOfBirth: "1935-03-15",
        dateOfPassing: "2023-08-20",
        relation: "Grandmother",
        profilePhoto: null,
        memorialType: "standard",
        biography: "Dorothy was a beloved grandmother who touched countless lives with her warmth and wisdom.",
        theme: "classic",
        isPublic: true,
        password: null,
        familyOnly: false,
        isPublished: true,
        progress: 45,
        totalViews: 1248,
        uniqueVisitors: 532,
      },
      {
        id: "2",
        fullName: "Robert Mitchell",
        dateOfBirth: "1942-07-22",
        dateOfPassing: "2024-01-10",
        relation: "Father",
        profilePhoto: null,
        memorialType: "premium",
        biography: "A devoted father and community leader who inspired everyone around him.",
        theme: "modern",
        isPublic: true,
        password: null,
        familyOnly: false,
        isPublished: false,
        progress: 72,
        totalViews: 856,
        uniqueVisitors: 324,
      },
      {
        id: "3",
        fullName: "Margaret Chen",
        dateOfBirth: "1958-11-03",
        dateOfPassing: "2023-12-25",
        relation: "Mother",
        profilePhoto: null,
        memorialType: "standard",
        biography: null,
        theme: "minimal",
        isPublic: false,
        password: "family2024",
        familyOnly: true,
        isPublished: false,
        progress: 28,
        totalViews: 156,
        uniqueVisitors: 42,
      },
    ];

    const timelineEvents: TimelineEvent[] = [
      {
        id: "t1",
        memorialId: "1",
        title: "Born in Springfield",
        date: "1935-03-15",
        description: "Dorothy was born on a sunny spring morning to loving parents.",
        photo: null,
      },
      {
        id: "t2",
        memorialId: "1",
        title: "Graduated High School",
        date: "1953-06-10",
        description: "Top of her class, Dorothy graduated with honors and dreams of becoming a teacher.",
        photo: null,
      },
      {
        id: "t3",
        memorialId: "1",
        title: "Married Thomas Lane",
        date: "1957-09-14",
        description: "A beautiful autumn wedding that began 60 years of love and partnership.",
        photo: null,
      },
      {
        id: "t4",
        memorialId: "1",
        title: "First Child Born",
        date: "1959-04-20",
        description: "Welcomed their first child, Michael, into the world.",
        photo: null,
      },
      {
        id: "t5",
        memorialId: "1",
        title: "Retirement Celebration",
        date: "2000-06-30",
        description: "After 35 years of teaching, Dorothy retired with a celebration attended by hundreds of former students.",
        photo: null,
      },
    ];

    const galleryItems: GalleryItem[] = [
      { id: "g1", memorialId: "1", type: "image", url: "", caption: "Family reunion 1985" },
      { id: "g2", memorialId: "1", type: "image", url: "", caption: "Wedding day 1957" },
      { id: "g3", memorialId: "1", type: "image", url: "", caption: "Retirement party" },
      { id: "g4", memorialId: "1", type: "image", url: "", caption: "80th birthday" },
      { id: "g5", memorialId: "1", type: "image", url: "", caption: "Grandchildren visit" },
      { id: "g6", memorialId: "1", type: "video", url: "", caption: "Christmas message 2022" },
    ];

    const tributes: Tribute[] = [
      {
        id: "tr1",
        memorialId: "1",
        senderName: "Sarah K.",
        type: "tribute",
        content: "Grandma Dorothy was the heart of our family. Her apple pie recipe will live on forever in our hearts.",
        giftType: null,
        status: "approved",
        createdAt: "2024-01-15T14:30:00Z",
      },
      {
        id: "tr2",
        memorialId: "1",
        senderName: "John M.",
        type: "gift",
        content: "In loving memory",
        giftType: "candle",
        status: "approved",
        createdAt: "2024-01-14T10:15:00Z",
      },
      {
        id: "tr3",
        memorialId: "1",
        senderName: "Guest",
        type: "message",
        content: "Mrs. Lane was my favorite teacher. She believed in me when no one else did.",
        giftType: null,
        status: "pending",
        createdAt: "2024-01-16T09:45:00Z",
      },
      {
        id: "tr4",
        memorialId: "1",
        senderName: "Emily R.",
        type: "gift",
        content: "Forever in our hearts",
        giftType: "flowers",
        status: "approved",
        createdAt: "2024-01-13T16:20:00Z",
      },
      {
        id: "tr5",
        memorialId: "1",
        senderName: "Anonymous",
        type: "message",
        content: "Rest in peace.",
        giftType: null,
        status: "pending",
        createdAt: "2024-01-16T11:00:00Z",
      },
      {
        id: "tr6",
        memorialId: "1",
        senderName: "Mark T.",
        type: "tribute",
        content: "A beautiful soul who made everyone feel welcome.",
        giftType: null,
        status: "reported",
        createdAt: "2024-01-12T08:30:00Z",
      },
    ];

    const activityLogs: ActivityLog[] = [
      {
        id: "a1",
        memorialId: "1",
        description: "Sarah left a tribute",
        createdAt: "2024-01-16T14:30:00Z",
      },
      {
        id: "a2",
        memorialId: "1",
        description: "3 people viewed the memorial today",
        createdAt: "2024-01-16T12:00:00Z",
      },
      {
        id: "a3",
        memorialId: "1",
        description: "John sent a virtual candle gift",
        createdAt: "2024-01-15T10:15:00Z",
      },
      {
        id: "a4",
        memorialId: "1",
        description: "Emily shared the memorial",
        createdAt: "2024-01-14T09:00:00Z",
      },
    ];

    memorials.forEach((m) => this.memorials.set(m.id, m));
    timelineEvents.forEach((e) => this.timelineEvents.set(e.id, e));
    galleryItems.forEach((i) => this.galleryItems.set(i.id, i));
    tributes.forEach((t) => this.tributes.set(t.id, t));
    activityLogs.forEach((l) => this.activityLogs.set(l.id, l));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMemorials(): Promise<Memorial[]> {
    return Array.from(this.memorials.values());
  }

  async getMemorial(id: string): Promise<Memorial | undefined> {
    return this.memorials.get(id);
  }

  async createMemorial(insertMemorial: InsertMemorial): Promise<Memorial> {
    const id = randomUUID();
    const memorial: Memorial = {
      id,
      fullName: insertMemorial.fullName,
      dateOfBirth: insertMemorial.dateOfBirth,
      dateOfPassing: insertMemorial.dateOfPassing,
      relation: insertMemorial.relation,
      profilePhoto: insertMemorial.profilePhoto ?? null,
      memorialType: insertMemorial.memorialType ?? "standard",
      biography: insertMemorial.biography ?? null,
      theme: insertMemorial.theme ?? "classic",
      isPublic: insertMemorial.isPublic ?? true,
      password: insertMemorial.password ?? null,
      familyOnly: insertMemorial.familyOnly ?? false,
      isPublished: insertMemorial.isPublished ?? false,
      progress: insertMemorial.progress ?? 15,
      totalViews: insertMemorial.totalViews ?? 0,
      uniqueVisitors: insertMemorial.uniqueVisitors ?? 0,
    };
    this.memorials.set(id, memorial);
    return memorial;
  }

  async updateMemorial(id: string, updates: Partial<InsertMemorial>): Promise<Memorial | undefined> {
    const memorial = this.memorials.get(id);
    if (!memorial) return undefined;
    const updated: Memorial = { ...memorial, ...updates };
    this.memorials.set(id, updated);
    return updated;
  }

  async deleteMemorial(id: string): Promise<boolean> {
    return this.memorials.delete(id);
  }

  async getTimelineEvents(memorialId: string): Promise<TimelineEvent[]> {
    return Array.from(this.timelineEvents.values()).filter(
      (e) => e.memorialId === memorialId
    );
  }

  async getTimelineEvent(id: string): Promise<TimelineEvent | undefined> {
    return this.timelineEvents.get(id);
  }

  async createTimelineEvent(insertEvent: InsertTimelineEvent): Promise<TimelineEvent> {
    const id = randomUUID();
    const event: TimelineEvent = {
      id,
      memorialId: insertEvent.memorialId,
      title: insertEvent.title,
      date: insertEvent.date,
      description: insertEvent.description ?? null,
      photo: insertEvent.photo ?? null,
    };
    this.timelineEvents.set(id, event);
    return event;
  }

  async updateTimelineEvent(id: string, updates: Partial<InsertTimelineEvent>): Promise<TimelineEvent | undefined> {
    const event = this.timelineEvents.get(id);
    if (!event) return undefined;
    const updated: TimelineEvent = { ...event, ...updates };
    this.timelineEvents.set(id, updated);
    return updated;
  }

  async deleteTimelineEvent(id: string): Promise<boolean> {
    return this.timelineEvents.delete(id);
  }

  async getGalleryItems(memorialId: string): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values()).filter(
      (i) => i.memorialId === memorialId
    );
  }

  async getGalleryItem(id: string): Promise<GalleryItem | undefined> {
    return this.galleryItems.get(id);
  }

  async createGalleryItem(insertItem: InsertGalleryItem): Promise<GalleryItem> {
    const id = randomUUID();
    const item: GalleryItem = {
      id,
      memorialId: insertItem.memorialId,
      type: insertItem.type ?? "image",
      url: insertItem.url,
      caption: insertItem.caption ?? null,
    };
    this.galleryItems.set(id, item);
    return item;
  }

  async updateGalleryItem(id: string, updates: Partial<InsertGalleryItem>): Promise<GalleryItem | undefined> {
    const item = this.galleryItems.get(id);
    if (!item) return undefined;
    const updated: GalleryItem = { ...item, ...updates };
    this.galleryItems.set(id, updated);
    return updated;
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    return this.galleryItems.delete(id);
  }

  async getTributes(memorialId: string): Promise<Tribute[]> {
    return Array.from(this.tributes.values()).filter(
      (t) => t.memorialId === memorialId
    );
  }

  async getTribute(id: string): Promise<Tribute | undefined> {
    return this.tributes.get(id);
  }

  async createTribute(insertTribute: InsertTribute): Promise<Tribute> {
    const id = randomUUID();
    const tribute: Tribute = {
      id,
      memorialId: insertTribute.memorialId,
      senderName: insertTribute.senderName,
      type: insertTribute.type,
      content: insertTribute.content ?? null,
      giftType: insertTribute.giftType ?? null,
      status: insertTribute.status ?? "pending",
      createdAt: insertTribute.createdAt,
    };
    this.tributes.set(id, tribute);
    return tribute;
  }

  async updateTribute(id: string, updates: Partial<InsertTribute>): Promise<Tribute | undefined> {
    const tribute = this.tributes.get(id);
    if (!tribute) return undefined;
    const updated: Tribute = { ...tribute, ...updates };
    this.tributes.set(id, updated);
    return updated;
  }

  async deleteTribute(id: string): Promise<boolean> {
    return this.tributes.delete(id);
  }

  async getActivityLogs(memorialId: string): Promise<ActivityLog[]> {
    return Array.from(this.activityLogs.values())
      .filter((l) => l.memorialId === memorialId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createActivityLog(insertLog: InsertActivityLog): Promise<ActivityLog> {
    const id = randomUUID();
    const log: ActivityLog = {
      id,
      memorialId: insertLog.memorialId,
      description: insertLog.description,
      createdAt: insertLog.createdAt,
    };
    this.activityLogs.set(id, log);
    return log;
  }
}

export const storage = new MemStorage();
