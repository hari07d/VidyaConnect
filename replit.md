# Temple Management System - Compressed Guide

## Overview
This full-stack temple management system serves a multi-lingual temple community, offering features for seva bookings, donations, live streaming, and comprehensive administrative controls. It aims to integrate various temple operations into a streamlined digital platform, enhancing community engagement and administrative efficiency. The system includes full devotee management functionality, from registration and profiles to spiritual journey tracking.

## Recent Changes (November 16, 2025)
- **CC Avenue Payment Gateway Integration**: Implemented secure online payment processing for Daily Pooja bookings
  - **Backend Infrastructure**: Created CC Avenue configuration module with encryption/decryption utilities using node-ccavenue package
  - **Payment Flow**: 
    1. User submits booking → Creates booking record
    2. System initiates CC Avenue payment → Encrypts order data
    3. Redirects to CC Avenue gateway for payment
    4. Handles payment response → Updates booking status
    5. Redirects to success/failure pages
  - **API Endpoints**:
    - POST `/api/ccavenue/initiate-payment` - Creates encrypted payment request
    - POST `/api/ccavenue/response` - Handles payment gateway callback
    - POST `/api/ccavenue/cancel` - Handles payment cancellation
  - **Frontend Updates**:
    - Removed CASH payment option (only ONLINE via CC Avenue)
    - Auto-redirects to CC Avenue after booking creation
    - Payment pages: /payment-success, /payment-failed, /payment-cancelled
  - **Environment Variables**: CCAVENUE_MERCHANT_ID, CCAVENUE_WORKING_KEY, CCAVENUE_ACCESS_CODE
  - **Test vs Production**: Automatically selects test/production gateway URL based on NODE_ENV

## Previous Changes (November 16, 2025)
- **Daily Pooja Booking Auto-Fill Feature**: Implemented intelligent auto-fill functionality that populates booking details based on mobile number.
  - **Form Reordering**: WhatsApp Number field now appears FIRST, followed by Seva Kartha Name
  - **Auto-Fill API**: GET `/api/booking-details-by-mobile/:mobile` endpoint fetches previous booking details
  - **Smart Auto-Complete**: When a valid mobile number (10-15 digits) is entered, the system automatically:
    - Fetches the most recent booking for that number
    - Auto-fills: Seva Kartha Name, Gotra, Rashi, and Nakshatra
    - Shows "Details Loaded" toast notification
  - **Privacy Protection**: Fields are cleared when switching to a different mobile number (prevents stale data leak)
  - **Manual Entry Supported**: Users with no previous bookings can still enter details manually
  - **User Tracking**: All bookings now linked to logged-in user's OAuth ID for profile page display
- **Manual Gotra Entry**: Enhanced Gotra field with searchable combobox allowing custom Gotra entry
  - **Dual Mode**: Users can select from 108 predefined gotras OR type custom gotras
  - **Search Functionality**: Real-time filtering of predefined gotras as user types
  - **Custom Gotra Protection**: Custom gotras are preserved during auto-fill and never overwritten
  - **Smart Auto-Fill**: Predefined gotras are overwritten by auto-fill, custom gotras are preserved
  - **User Feedback**: Toast message confirms when custom Gotra is preserved during auto-fill
- **Bidirectional Rashi-Nakshatra Filtering**: Intelligent filtering in both directions between Rashi (zodiac sign) and Nakshatra (birth star)
  - **Rashi → Nakshatra**: When Rashi is selected (and Nakshatra is empty), only the 3 Nakshatras related to that zodiac sign are shown
  - **Nakshatra → Rashi**: When Nakshatra is selected (and Rashi is empty), only the Rashi(s) containing that Nakshatra are shown (1-2 Rashis)
  - **Complete Mappings**: All 12 Rashis and 27 Nakshatras with their relationships defined
  - **Auto-Clear Invalid Selections**: When one field changes, incompatible selections in the other field are automatically cleared
  - **Overlapping Nakshatras**: 9 Nakshatras span 2 adjacent Rashis (Krittika, Mrigashirsha, Punarvasu, Uttara Phalguni, Chitra, Vishakha, Uttara Ashadha, Dhanishta, Purva Bhadrapada)
  - **Smart Filtering Logic**: Filtering only applies when one field is empty, preventing "locked" selections and allowing flexible user input

## Previous Changes (November 14, 2025)
- **Daily Pooja Multi-Seva Booking System**: Implemented comprehensive booking functionality allowing devotees to book multiple daily pooja sevas in a single transaction with complete personal details.
  - **Database Schema Updates**: Added new columns to seva_bookings table: seva_kartha_name, gotra, rashi, nakshatra, whatsapp_number, seva_items (JSONB array)
  - **Dropdown Data Constants**: Created arrays for GOTRAS (108 traditional gotras), RASHIS (12 zodiac signs with Sanskrit names), NAKSHATRAS (27 birth stars)
  - **Daily Pooja Booking Page** (`/daily-pooja-booking`): Full-featured form with:
    - Personal details: Seva Kartha Name, Gotra, Rashi, Nakshatra, WhatsApp Number, Seva Date
    - Dynamic seva selection: Add multiple sevas with group and item dropdowns
    - Auto-calculated total amount
    - Form validation using React Hook Form and Zod
  - **Backend API**: POST `/api/daily-pooja-bookings` with comprehensive validation, seva item verification, and JSONB storage
  - **Seva Group Page** (`/seva-group/:id`): New page to display all sevas within a specific group with "Book Now" buttons
  - **Online Services Integration**: Added "Book Daily Pooja" button to Daily Pooja section, "View Sevas" buttons on group cards linking to dedicated group pages

## Previous Changes (November 10, 2025)
- **Daily Pooja Category - Seva Groups Display**: Modified the Online Services page to display seva groups instead of individual items for the Daily Pooja category. This provides a better organizational structure where users can browse by group and then view items within each group.
- **Ultra-Advanced Online Services Page**: Complete redesign with cutting-edge UX features:
  - **Featured Sevas Section**: Top 3 sevas displayed in premium gradient cards
  - **Category Filter Tabs**: Quick navigation tabs with icons, labels, and real-time counts for each category (All Sevas, Daily Pooja, Vedic Chanting, Annadana, Special Occasion)
  - **View Mode Toggle**: Switch between Grid view (card layout) and List view (horizontal layout) for different browsing preferences
  - **Quick View Modal**: Preview seva details in a dialog without navigating away, with instant booking option
  - **Enhanced Seva Cards**: Gradient headers, smart badges (Popular for sevas >₹2000, New for recent additions), hover animations, and improved visual hierarchy
  - **Advanced Search & Filters**: Real-time search across all seva fields, collapsible filter panel with price range, date, and sorting options
  - **Favorites/Wishlist System**: Save sevas for later with heart icon, localStorage persistence, and favorites counter in toolbar
  - **Comparison Tool**: Select up to 3 sevas to compare side-by-side in detailed comparison table showing amount, time, type, category, and instructions
  - **Share Functionality**: Share sevas via copy link or WhatsApp with dedicated share buttons on cards and Quick View
  - **Related Sevas Recommendations**: Smart algorithm shows up to 3 similar sevas based on category match and price similarity (±30%) in Quick View modal
  - **Statistics Dashboard**: Visual insights panel showing total sevas, average price, popular sevas count, affordable options, favorites count, and highest price with color-coded gradient cards
  - **Responsive Design**: Fully mobile-optimized with adaptive layouts and touch-friendly interactions
  - **Database Schema Fix**: Corrected seva_items foreign key constraint (group_id now properly references seva_groups.id instead of seva_types.id)
  - **Sample Data**: Created sevas for Annadana (4), Vedic Chanting (3), and Special Occasion (4) categories to populate all category sections

## Previous Changes (November 2, 2025)
- **Daily Pooja Seva Image Upload**: Added image upload functionality to Daily Pooja Seva management, allowing admins to upload and manage images for each daily pooja service. Simplified the admin interface to show only essential fields (name, status, image, active status).

## Previous Changes (October 23, 2025)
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
- **Schema**: Comprehensive, covering spiritual journey tracking (personalized dashboards, activity logging, milestones, achievements, wellness metrics) and temple services (live streaming, seva booking, donation management, event calendar, educational programs), devotee management (registration, family members, profiles, achievements, levels), and hero section features (hero images, ticker messages).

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