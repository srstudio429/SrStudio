import { type User, type InsertUser, type Review, type InsertReview, type Contact, type InsertContact, type GalleryItem, type InsertGalleryItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getReviews(): Promise<Review[]>;
  getApprovedReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, updates: Partial<Review>): Promise<Review | undefined>;
  deleteReview(id: string): Promise<boolean>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  getGalleryItems(): Promise<GalleryItem[]>;
  getFeaturedGalleryItems(): Promise<GalleryItem[]>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  updateGalleryItem(id: string, updates: Partial<GalleryItem>): Promise<GalleryItem | undefined>;
  deleteGalleryItem(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private reviews: Map<string, Review> = new Map();
  private contacts: Map<string, Contact> = new Map();
  private galleryItems: Map<string, GalleryItem> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed some initial reviews
    const initialReviews = [
      {
        id: randomUUID(),
        name: "Anita & Suresh",
        service: "Wedding Photography",
        rating: 5,
        testimonial: "SR Studio captured our wedding day perfectly! Every moment was beautifully documented, and the quality of their work exceeded our expectations. Highly recommended!",
        approved: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Riya & Prateek",
        service: "Pre-Wedding Photography",
        rating: 5,
        testimonial: "Outstanding pre-wedding shoot! The team was professional, creative, and made us feel comfortable throughout. The photos came out stunning and captured our love story beautifully.",
        approved: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Meera Kapoor",
        service: "Commercial Photography",
        rating: 5,
        testimonial: "Exceptional commercial photography services! They understood our brand vision and delivered high-quality images that perfectly showcased our products. Professional and reliable.",
        approved: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Vikram & Deepika",
        service: "Cinematic Film",
        rating: 5,
        testimonial: "The cinematic film they created for our wedding was absolutely breathtaking! Every frame was like a work of art. We watch it often and it brings back all the beautiful memories.",
        approved: true,
        createdAt: new Date(),
      },
    ];

    initialReviews.forEach(review => {
      this.reviews.set(review.id, review);
    });

    // Seed gallery items
    const initialGallery = [
      {
        id: randomUUID(),
        src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200",
        alt: "Indian wedding ceremony",
        caption: "Traditional Indian Wedding Ceremony",
        location: "Mumbai, India",
        service: "Wedding Photography",
        featured: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Pre-wedding couple shoot",
        caption: "Romantic Pre-Wedding Session",
        location: "Goa, India",
        service: "Pre-Wedding Photography",
        featured: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        alt: "Bridal portrait",
        caption: "Bridal Portrait with Traditional Jewelry",
        location: "Jaipur, India",
        service: "Wedding Photography",
        featured: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        alt: "Corporate event",
        caption: "Corporate Event Documentation",
        location: "Delhi, India",
        service: "Commercial Photography",
        featured: true,
        createdAt: new Date(),
      },
    ];

    initialGallery.forEach(item => {
      this.galleryItems.set(item.id, item);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values()).sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getApprovedReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(review => review.approved)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      approved: false,
      createdAt: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async updateReview(id: string, updates: Partial<Review>): Promise<Review | undefined> {
    const review = this.reviews.get(id);
    if (!review) return undefined;
    
    const updatedReview = { ...review, ...updates };
    this.reviews.set(id, updatedReview);
    return updatedReview;
  }

  async deleteReview(id: string): Promise<boolean> {
    return this.reviews.delete(id);
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      phone: insertContact.phone || null,
      eventDate: insertContact.eventDate || null,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values()).sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async getFeaturedGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values())
      .filter(item => item.featured)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
  }

  async createGalleryItem(insertItem: InsertGalleryItem): Promise<GalleryItem> {
    const id = randomUUID();
    const item: GalleryItem = {
      ...insertItem,
      id,
      featured: insertItem.featured || null,
      createdAt: new Date(),
    };
    this.galleryItems.set(id, item);
    return item;
  }

  async updateGalleryItem(id: string, updates: Partial<GalleryItem>): Promise<GalleryItem | undefined> {
    const item = this.galleryItems.get(id);
    if (!item) return undefined;
    
    const updatedItem = { ...item, ...updates };
    this.galleryItems.set(id, updatedItem);
    return updatedItem;
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    return this.galleryItems.delete(id);
  }
}

export const storage = new MemStorage();
