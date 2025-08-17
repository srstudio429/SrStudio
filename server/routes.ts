import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema, insertContactSchema, insertGallerySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Reviews routes
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getApprovedReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.get("/api/admin/reviews", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const reviewData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid review data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create review" });
      }
    }
  });

  app.patch("/api/admin/reviews/:id", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const { id } = req.params;
      const updates = req.body;
      const review = await storage.updateReview(id, updates);
      
      if (!review) {
        return res.status(404).json({ error: "Review not found" });
      }
      
      res.json(review);
    } catch (error) {
      res.status(500).json({ error: "Failed to update review" });
    }
  });

  app.delete("/api/admin/reviews/:id", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const { id } = req.params;
      const deleted = await storage.deleteReview(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Review not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete review" });
    }
  });

  // Contact routes
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.status(201).json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid contact data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to submit contact form" });
      }
    }
  });

  app.get("/api/admin/contacts", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // Gallery routes
  app.get("/api/gallery", async (req, res) => {
    try {
      const gallery = await storage.getGalleryItems();
      res.json(gallery);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gallery" });
    }
  });

  app.get("/api/gallery/featured", async (req, res) => {
    try {
      const featured = await storage.getFeaturedGalleryItems();
      res.json(featured);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured gallery" });
    }
  });

  app.post("/api/admin/gallery", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const itemData = insertGallerySchema.parse(req.body);
      const item = await storage.createGalleryItem(itemData);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid gallery item data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create gallery item" });
      }
    }
  });

  app.patch("/api/admin/gallery/:id", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const { id } = req.params;
      const updates = req.body;
      const item = await storage.updateGalleryItem(id, updates);
      
      if (!item) {
        return res.status(404).json({ error: "Gallery item not found" });
      }
      
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update gallery item" });
    }
  });

  app.delete("/api/admin/gallery/:id", async (req, res) => {
    try {
      const { passphrase } = req.query;
      if (passphrase !== process.env.ADMIN_PASSPHRASE) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
      const { id } = req.params;
      const deleted = await storage.deleteGalleryItem(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Gallery item not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete gallery item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
