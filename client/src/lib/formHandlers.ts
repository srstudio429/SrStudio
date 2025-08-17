import { apiRequest } from './queryClient';
import { InsertContact, InsertReview } from '@shared/schema';

export async function submitContactForm(formData: InsertContact) {
  const response = await apiRequest('POST', '/api/contact', formData);
  return response.json();
}

export async function submitFeedback(formData: InsertReview) {
  const response = await apiRequest('POST', '/api/reviews', formData);
  return response.json();
}

// Optional: Formspree integration for contact form
export async function submitContactFormWithFormspree(formData: InsertContact) {
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  
  if (!formspreeId) {
    // Fallback to our API
    return submitContactForm(formData);
  }

  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      eventDate: formData.eventDate,
      message: formData.message,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to submit form via Formspree');
  }

  return response.json();
}

// Email validation helper
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation helper
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Rate limiting helper (client-side basic implementation)
class RateLimiter {
  private attempts: Map<string, number[]> = new Map();
  private readonly maxAttempts = 3;
  private readonly windowMs = 60000; // 1 minute

  canSubmit(identifier: string): boolean {
    const now = Date.now();
    const userAttempts = this.attempts.get(identifier) || [];
    
    // Remove attempts outside the time window
    const recentAttempts = userAttempts.filter(time => now - time < this.windowMs);
    
    this.attempts.set(identifier, recentAttempts);
    
    return recentAttempts.length < this.maxAttempts;
  }

  recordAttempt(identifier: string): void {
    const userAttempts = this.attempts.get(identifier) || [];
    userAttempts.push(Date.now());
    this.attempts.set(identifier, userAttempts);
  }
}

export const rateLimiter = new RateLimiter();
