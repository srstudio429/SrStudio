# SR Studio - Premium Photography & Videography Website

A modern, responsive React website for SR Studio offering photography and videography services including weddings, pre-weddings, commercial, and cinematic films.

## 🌟 Featuresss

- **Modern Design**: Cinematic design with dark/light theme support
- **Interactive Elements**: Particle background, smooth animations, and micro-interactions
- **Comprehensive Services**: Wedding, pre-wedding, commercial, and cinematic film photography
- **Gallery Management**: Responsive masonry gallery with lightbox functionality
- **Review System**: Customer testimonials with admin management panel
- **Contact Forms**: Professional contact and feedback forms with validation
- **Admin Panel**: Secure admin interface for managing reviews and content
- **Responsive Design**: Mobile-first approach with excellent accessibility
- **Performance Optimized**: Lazy loading, image optimization, and fast load times

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for state management and API calls
- **Wouter** for client-side routing
- **React Hook Form** with Zod validation
- **Shadcn/ui** components

### Backend
- **Express.js** server
- **In-memory storage** (easily switchable to database)
- **RESTful API** design
- **Zod** for data validation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sr-studio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```env
   ADMIN_PASSPHRASE=your_secure_admin_passphrase
   VITE_FORMSPREE_ID=your_formspree_id_optional
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5000`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ADMIN_PASSPHRASE` | Admin panel access passphrase | Yes |
| `VITE_FORMSPREE_ID` | Formspree form ID for contact form | No |
| `VITE_GOOGLE_ANALYTICS_ID` | Google Analytics measurement ID | No |
| `SMTP_HOST` | SMTP server for email notifications | No |
| `SMTP_USER` | SMTP username | No |
| `SMTP_PASS` | SMTP password | No |

### Admin Panel Access

1. Navigate to `/admin/reviews`
2. Enter the admin passphrase (set in `ADMIN_PASSPHRASE`)
3. Manage reviews: approve, edit, or delete customer testimonials

## 📁 Project Structure

