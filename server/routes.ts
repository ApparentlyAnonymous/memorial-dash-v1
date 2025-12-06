import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertMemorialSchema,
  insertTimelineEventSchema,
  insertGalleryItemSchema,
  insertTributeSchema,
  insertActivityLogSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/memorials", async (_req, res) => {
    try {
      const memorials = await storage.getMemorials();
      res.json(memorials);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch memorials" });
    }
  });

  app.get("/api/memorials/:id", async (req, res) => {
    try {
      const memorial = await storage.getMemorial(req.params.id);
      if (!memorial) {
        return res.status(404).json({ error: "Memorial not found" });
      }
      res.json(memorial);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch memorial" });
    }
  });

  app.post("/api/memorials", async (req, res) => {
    try {
      const parsed = insertMemorialSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const memorial = await storage.createMemorial(parsed.data);
      res.status(201).json(memorial);
    } catch (error) {
      res.status(500).json({ error: "Failed to create memorial" });
    }
  });

  app.put("/api/memorials/:id", async (req, res) => {
    try {
      const parsed = insertMemorialSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const memorial = await storage.updateMemorial(req.params.id, parsed.data);
      if (!memorial) {
        return res.status(404).json({ error: "Memorial not found" });
      }
      res.json(memorial);
    } catch (error) {
      res.status(500).json({ error: "Failed to update memorial" });
    }
  });

  app.delete("/api/memorials/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteMemorial(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Memorial not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete memorial" });
    }
  });

  app.get("/api/memorials/:id/timeline", async (req, res) => {
    try {
      const events = await storage.getTimelineEvents(req.params.id);
      res.json(events);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch timeline events" });
    }
  });

  app.post("/api/memorials/:id/timeline", async (req, res) => {
    try {
      const parsed = insertTimelineEventSchema.safeParse({
        ...req.body,
        memorialId: req.params.id,
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const event = await storage.createTimelineEvent(parsed.data);
      res.status(201).json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to create timeline event" });
    }
  });

  app.put("/api/timeline/:id", async (req, res) => {
    try {
      const parsed = insertTimelineEventSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const event = await storage.updateTimelineEvent(req.params.id, parsed.data);
      if (!event) {
        return res.status(404).json({ error: "Timeline event not found" });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: "Failed to update timeline event" });
    }
  });

  app.delete("/api/timeline/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTimelineEvent(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Timeline event not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete timeline event" });
    }
  });

  app.get("/api/memorials/:id/gallery", async (req, res) => {
    try {
      const items = await storage.getGalleryItems(req.params.id);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gallery items" });
    }
  });

  app.post("/api/memorials/:id/gallery", async (req, res) => {
    try {
      const parsed = insertGalleryItemSchema.safeParse({
        ...req.body,
        memorialId: req.params.id,
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.createGalleryItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to create gallery item" });
    }
  });

  app.put("/api/gallery/:id", async (req, res) => {
    try {
      const parsed = insertGalleryItemSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const item = await storage.updateGalleryItem(req.params.id, parsed.data);
      if (!item) {
        return res.status(404).json({ error: "Gallery item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update gallery item" });
    }
  });

  app.delete("/api/gallery/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteGalleryItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Gallery item not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete gallery item" });
    }
  });

  app.get("/api/memorials/:id/tributes", async (req, res) => {
    try {
      const tributes = await storage.getTributes(req.params.id);
      res.json(tributes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tributes" });
    }
  });

  app.post("/api/memorials/:id/tributes", async (req, res) => {
    try {
      const parsed = insertTributeSchema.safeParse({
        ...req.body,
        memorialId: req.params.id,
        createdAt: new Date().toISOString(),
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const tribute = await storage.createTribute(parsed.data);
      res.status(201).json(tribute);
    } catch (error) {
      res.status(500).json({ error: "Failed to create tribute" });
    }
  });

  app.put("/api/tributes/:id", async (req, res) => {
    try {
      const parsed = insertTributeSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const tribute = await storage.updateTribute(req.params.id, parsed.data);
      if (!tribute) {
        return res.status(404).json({ error: "Tribute not found" });
      }
      res.json(tribute);
    } catch (error) {
      res.status(500).json({ error: "Failed to update tribute" });
    }
  });

  app.delete("/api/tributes/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTribute(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Tribute not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete tribute" });
    }
  });

  app.get("/api/memorials/:id/activity", async (req, res) => {
    try {
      const logs = await storage.getActivityLogs(req.params.id);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch activity logs" });
    }
  });

  app.post("/api/memorials/:id/activity", async (req, res) => {
    try {
      const parsed = insertActivityLogSchema.safeParse({
        ...req.body,
        memorialId: req.params.id,
        createdAt: new Date().toISOString(),
      });
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors });
      }
      const log = await storage.createActivityLog(parsed.data);
      res.status(201).json(log);
    } catch (error) {
      res.status(500).json({ error: "Failed to create activity log" });
    }
  });

  return httpServer;
}
