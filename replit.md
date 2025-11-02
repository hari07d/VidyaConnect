# Temple Management System - Compressed Guide

## Overview
This full-stack temple management system serves a multi-lingual temple community, offering features for seva bookings, donations, live streaming, and comprehensive administrative controls. It aims to integrate various temple operations into a streamlined digital platform, enhancing community engagement and administrative efficiency. The system includes full devotee management functionality, from registration and profiles to spiritual journey tracking.

## Recent Changes (November 2, 2025)
- **Seva Groups Visual Cards**: Added clickable seva group cards to the public seva booking page (/online-services/seva-booking). Devotees can now visually browse and filter sevas by clicking on category cards displayed in a responsive grid layout (2-5 columns). Each card shows group name, description, seva count, and image (if uploaded). Features "All Sevas" card for clearing filters, active state highlighting with orange borders, and smooth hover effects. Integrates seamlessly with existing search and dropdown filters.

## Previous Changes (October 29, 2025)
- **Seva Groups Manager**: Implemented comprehensive admin interface for managing seva categories/groups with CRUD operations, image upload support (JSONB array), enable/disable toggles, and sorting functionality. Located at `/admin/seva-groups` with Church icon in admin navigation.
- **Hero Scrolling Ticker Messages**: Implemented scrolling text/ticker functionality in the hero section with full admin controls for managing announcements, including customizable colors, speed, and positioning. CSP-compliant CSS animation system.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **UI Framework**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom theming, CSP-compliant animations
- **UI/UX Decisions**: Spiritual-themed loading animations, customizable themes (saffron, gold, deep orange), responsive design, simplified image crop functionality, and accessibility features (high contrast, font size, screen reader, keyboard navigation, reduced motion).
- **Mobile Navigation**: Gesture-based navigation system with swipe gestures, mobile-only interface, touch-friendly design, mobile header, side navigation menu, and bottom navigation dots.
- **Hero Section Features**: 
  - Cinematic widescreen layout with full viewport coverage
  - Minimal vignette overlay (15-35% opacity) for image visibility
  - Scrolling ticker messages with admin controls
  - Customizable ticker colors, speeds, and positioning

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Authentication**: Passport.js with local strategy and PostgreSQL-based persistent session management (bcrypt for hashing, secure cookies, 7-day persistence). Includes flexible login options (email/phone, password/OTP), secure OTP management, and social media login via Replit Auth (Google, GitHub, X, Apple) with account linking.
- **File Upload**: Multer
- **Payment Processing**: Stripe integration
- **Email Service**: SendGrid

### Database
- **Database**: PostgreSQL (configured for Neon Database)
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Migrations**: Drizzle Kit
- **Schema**: Comprehensive, covering spiritual journey tracking (personalized dashboards, activity logging, milestones, achievements, wellness metrics) and temple services (live streaming, seva booking, donation management, event calendar, educational programs), devotee management (registration, family members, profiles, achievements, levels), seva organization (seva_groups table with multilingual support, images JSONB array, enable/disable, sorting), and hero section features (hero images, ticker messages).

### System Design Choices
- **Multi-Language Support**: Supports 6 languages (English, Hindi, Kannada, Telugu, Tamil, Sanskrit) with font optimization for Indic scripts, dynamic switching, and persistent preferences.
- **Data Flow**: Client-server communication via React Query with RESTful APIs.
- **Performance Optimization**: Code splitting, image lazy loading, database query optimization, and caching.
- **Welcome Screen**: Sophisticated animated welcome screen for first-time visitors with spiritual quotes, dynamic visual effects, and progressive animation sequence.

## External Dependencies

- **Payment Processing**: Stripe for credit card processing, donations, and seva bookings.
- **Email Service**: SendGrid for transactional emails and notifications.
- **File Storage**: Local file system storage in `/attached_assets` for images, with Hero Image Management system.
- **Live Streaming**: YouTube API for live stream embedding and audio streaming for temple radio.
- **Gallery**: User-facing gallery with photo and video sections, search, category filtering.
- **Social Login**: Direct OAuth integration with Google, Facebook, and X (Twitter) using Passport.js strategies.

## Social Media Login Integration

**Status**: ✅ Completed (October 2025)

The temple management system supports direct OAuth login with Google, Facebook, and X (Twitter), providing users with native social media authentication alongside the existing email/phone/OTP system.

### Supported Providers
- **Google OAuth 2.0**: Using `passport-google-oauth20`
- **Facebook OAuth 2.0**: Using `passport-facebook`
- **Twitter/X OAuth 1.0a**: Using `passport-twitter`

### Database Schema
- **oauth_users Table**: Stores OAuth user profiles (id, provider, providerId, email, name, profileImageUrl, linkedUserId)
- **sessions Table**: Unified PostgreSQL session store shared by all authentication systems
- **Account Linking**: Automatic linking via email when OAuth user matches existing temple user

### API Endpoints
- `/api/auth/google` and `/api/auth/google/callback`
- `/api/auth/facebook` and `/api/auth/facebook/callback`
- `/api/auth/twitter` and `/api/auth/twitter/callback`
- `/api/auth/oauth/user` - Returns current OAuth user with linked account data

### Environment Variables Required
**Google:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
**Facebook:** `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET`
**Twitter/X:** `TWITTER_API_KEY`, `TWITTER_API_SECRET`
**Session:** `SESSION_SECRET` (shared by all auth systems)

### Frontend Integration
- EnhancedAuthPage displays separate buttons for Google, Facebook, and Twitter/X
- Each button features official brand logos and colors
- OAuth flow redirects to provider for authentication, then returns to app

### Security Features
- PostgreSQL-backed sessions with 7-day expiry
- Provider token validation
- Automatic secure account linking via email
- CSRF protection built into OAuth flow