# Temple Management System - Compressed Guide

## Overview
This full-stack temple management system provides a digital platform for a multi-lingual temple community. Its core purpose is to streamline temple operations, enhance community engagement, and offer comprehensive administrative controls. Key capabilities include seva bookings, donations, live streaming, and full devotee management, from registration and profile management to spiritual journey tracking. The system aims to integrate various temple functions into a unified and efficient digital experience.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, using Wouter for routing.
- **State Management**: Zustand for global state management.
- **Data Fetching**: TanStack Query (React Query) for efficient data retrieval.
- **UI Framework**: Radix UI components styled with shadcn/ui and Tailwind CSS for custom theming and CSP-compliant animations.
- **UI/UX Decisions**: Incorporates spiritual-themed loading animations, customizable themes (saffron, gold, deep orange), responsive design, simplified image cropping, and accessibility features (high contrast, font size, screen reader, keyboard navigation, reduced motion).
- **Mobile Navigation**: Features a gesture-based system with swipe gestures, a mobile-only interface, touch-friendly design, a mobile header, side navigation, and bottom navigation dots.
- **Hero Section**: Cinematic widescreen layout, vignette overlay, and scrolling ticker messages with admin-controlled colors, speed, and positioning.
- **Online Services Page**: Redesigned with featured sevas, category filter tabs, view mode toggle (Grid/List), quick view modal, enhanced seva cards with smart badges and animations, advanced search and filters, favorites/wishlist system, comparison tool, share functionality, related sevas recommendations, and a statistics dashboard.
- **Daily Pooja Booking**: Comprehensive booking functionality allowing multiple sevas in one transaction, including personal details, dynamic seva selection, auto-calculated totals, and form validation. Auto-fills booking details based on mobile number and supports manual/searchable custom Gotra entry. Implements bidirectional Rashi-Nakshatra filtering.
- **Profile Display**: In view mode (not editing), profile shows Name, Gotra, Rashi, and Nakshatra in a single line format with gradient background (orange-50 to amber-50) and dot separators (•). Family Members section appears directly below the single-line profile display. When editing, all fields are displayed including Personal Information, Contact Details, Address, and Special Notes. This provides a clean, simplified view for devotees while maintaining full editing capabilities.
- **Payment Integration**: CC Avenue gateway for secure online payment processing, supporting initiation, response handling, and cancellation.

### Backend
- **Runtime**: Node.js with Express.js, written in TypeScript with ESM modules.
- **Authentication**: Passport.js with a local strategy and PostgreSQL-based persistent session management (bcrypt for hashing, secure cookies). Supports email/phone, password/OTP login, secure OTP management, and social media login via Replit Auth (Google, GitHub, X, Apple) with account linking.
- **File Upload**: Multer for handling file uploads.

### Database
- **Database**: PostgreSQL (configured for Neon Database).
- **ORM**: Drizzle ORM for type-safe schema definitions, with Drizzle Kit for migrations.
- **Schema**: Comprehensive schema covering spiritual journey tracking (personalized dashboards, activity logging, milestones, achievements, wellness metrics), temple services (live streaming, seva booking, donation management, event calendar, educational programs), devotee management (registration, family members, profiles, achievements, levels), and hero section features (hero images, ticker messages). Updated to support multi-seva bookings with devotee details.

### System Design Choices
- **Multi-Language Support**: 6 languages (English, Hindi, Kannada, Telugu, Tamil, Sanskrit) with Indic script font optimization, dynamic switching, and persistent preferences.
- **Data Flow**: Client-server communication via React Query with RESTful APIs.
- **Performance Optimization**: Includes code splitting, image lazy loading, database query optimization, and caching.
- **Welcome Screen**: Features an animated welcome screen for first-time visitors with spiritual quotes and dynamic visual effects.

## External Dependencies

- **Payment Processing**: Stripe for credit card processing, donations, and seva bookings. CC Avenue for secure online payments, specifically for daily pooja bookings.
- **Email Service**: SendGrid for transactional emails and notifications.
- **File Storage**: Local file system storage in `/attached_assets` for images, managed by a Hero Image Management system.
- **Live Streaming**: YouTube API for live stream embedding and audio streaming for temple radio.
- **Social Login**: Direct OAuth integration with Google, Facebook, and X (Twitter) using Passport.js strategies, leveraging `passport-google-oauth20`, `passport-facebook`, and `passport-twitter`.