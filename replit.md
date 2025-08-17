# SR Studio - Photography & Videography Website

## Overview

SR Studio is a modern, responsive React-based website for a premium photography and videography business. The application showcases services including weddings, pre-weddings, commercial photography, and cinematic films. It features an interactive gallery system, customer review management, contact forms, and an admin panel for content management. The site emphasizes visual appeal with particle backgrounds, smooth animations, and a sophisticated dark/light theme system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18 with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Routing**: Lightweight client-side routing for single-page application navigation
- **Component Structure**: Organized into reusable UI components using Shadcn/ui design system
- **State Management**: React Query (TanStack Query) for server state and API data management
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Theme System**: Context-based dark/light mode toggle with persistent localStorage preferences

### Styling and UI
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Framer Motion**: Animation library for smooth transitions and micro-interactions
- **Particle Background**: Interactive particle effects with performance optimizations for low-power devices
- **Responsive Design**: Mobile-first approach with masonry gallery layouts
- **Design System**: Consistent color palette with custom accent colors and typography scales

### Backend Architecture
- **Express.js Server**: RESTful API server handling all backend operations
- **In-Memory Storage**: Temporary storage solution using Map-based data structures
- **Modular Storage Interface**: Abstracted storage layer supporting easy database migration
- **API Routes**: Organized route handlers for reviews, contacts, gallery, and admin operations
- **Data Validation**: Zod schemas for request/response validation and type safety

### Database Schema Design
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect configuration
- **Schema Structure**: Well-defined tables for users, reviews, contact submissions, and gallery items
- **Migration Support**: Database migration system ready for production deployment
- **Seed Data**: Initial content seeding for reviews and gallery items

### Authentication and Authorization
- **Passphrase-Based Admin Access**: Simple admin authentication using environment variables
- **Session Management**: Admin session persistence using sessionStorage
- **Route Protection**: Admin routes protected with passphrase validation
- **Permission Levels**: Separation between public content and admin management features

### Content Management
- **Review System**: Customer testimonials with approval workflow and admin management
- **Gallery Management**: Image gallery with categorization, featured items, and metadata
- **Contact Form Processing**: Structured contact submissions with validation
- **Admin Panel**: Complete CRUD operations for review and content management

### Performance Optimizations
- **Lazy Loading**: Image lazy loading with blur-up placeholders
- **Code Splitting**: Route-based code splitting for optimal bundle sizes
- **Caching Strategy**: React Query caching for API responses
- **Image Optimization**: Responsive images with multiple format support
- **Bundle Optimization**: Vite's production optimizations and tree shaking

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with TypeScript support
- **Vite**: Development server and build tool
- **Express.js**: Backend web framework
- **Node.js**: Runtime environment

### Database and ORM
- **Drizzle ORM**: Type-safe database operations
- **@neondatabase/serverless**: PostgreSQL database connection (configured for Neon)
- **pg**: PostgreSQL client library

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless UI components (@radix-ui/* packages)
- **Shadcn/ui**: Pre-built component library
- **Framer Motion**: Animation and transition library
- **Lucide React**: Icon library

### Form and Validation
- **React Hook Form**: Form management library
- **Zod**: Schema validation library
- **@hookform/resolvers**: Form validation resolvers

### State Management and Data Fetching
- **TanStack React Query**: Server state management
- **Wouter**: Lightweight router for React

### Development and Build Tools
- **TypeScript**: Type system for JavaScript
- **ESBuild**: Fast JavaScript bundler
- **PostCSS**: CSS processing tool
- **Autoprefixer**: CSS vendor prefix automation

### Optional Integrations
- **Formspree**: External form submission service (configured but optional)
- **Google Fonts**: Typography (Poppins, Inter font families)
- **Unsplash**: Stock photography for demo content

### Deployment Configuration
- **Environment Variables**: Configuration for database URL, admin passphrase, and Formspree ID
- **Production Build**: Optimized builds for static hosting platforms
- **Asset Management**: Static file serving and asset optimization