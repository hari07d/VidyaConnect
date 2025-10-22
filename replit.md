# Temple Management System - Compressed Guide

## Overview

This is a full-stack temple management system designed to serve a multi-lingual temple community. It provides features for seva bookings, donations, live streaming, and comprehensive administrative controls. The project aims to integrate various aspects of temple operations into a streamlined digital platform, enhancing community engagement and administrative efficiency.

**IMPORTANT**: Complete devotee management functionality has been fully restored to the system. This includes devotee registration, profiles, achievements, levels, spiritual journey tracking, and comprehensive administrative controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **State Management**: Zustand (for persistent state like language, authentication)
- **Data Fetching**: TanStack Query (React Query)
- **UI Framework**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom theming
- **UI/UX Decisions**: Incorporates spiritual-themed loading animations (Om, Lotus, Temple, etc.) with customizable themes and color palettes (saffron, gold, deep orange). Features responsive design for optimal display across mobile, tablet, and desktop, including image positioning and container systems. Simplified crop functionality with preset options for user-friendly image manipulation. Accessibility features include high contrast mode, font size adjustments, screen reader optimization, keyboard navigation, and reduced motion preferences.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Authentication**: Passport.js with local strategy and **PostgreSQL-based persistent session management**; uses bcrypt for password hashing and secure cookie configuration. Sessions persist across server restarts for 7 days, preventing authentication loss. Includes automatic session recovery and health checking mechanisms.
- **File Upload**: Multer
- **Payment Processing**: Stripe integration
- **Email Service**: SendGrid

### Database Layer
- **Database**: PostgreSQL (configured for Neon Database)
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Migrations**: Drizzle Kit
- **Schema**: Comprehensive, covering all temple operations, including spiritual journey tracking (personalized dashboards, activity logging, milestones, achievements, wellness metrics) and temple services (live streaming, seva booking, donation management, event calendar, educational programs).

### System Design Choices
- **Multi-Language Support**: Supports 6 languages (English, Hindi, Kannada, Telugu, Tamil, Sanskrit) with font optimization for Indic scripts, dynamic switching, and persistent preferences.
- **Data Flow**: Client-server communication managed by React Query with RESTful API endpoints. Drizzle ORM handles type-safe database queries. Authentication uses session-based logic with route protection middleware.
- **Performance Optimization**: Includes code splitting, image lazy loading, database query optimization, and caching strategies.

## External Dependencies

- **Payment Processing**: **Stripe** for credit card processing, donations, and seva bookings, including webhook handling.
- **Email Service**: **SendGrid** for transactional emails and notifications, utilizing template-based systems.
- **File Storage**: Local file system storage in `/attached_assets` for images, with optimization, format validation, and secure serving. This includes a Hero Image Management system with admin dashboard controls and cache prevention.
- **Live Streaming**: **YouTube API** for live stream embedding and audio streaming for temple radio, incorporating seasonal sound systems.
- **Gallery**: User-facing gallery feature with photo and video sections, search functionality, category filtering, and smooth animations. Videos are integrated within the gallery instead of separate tabs.

## Devotee Management System

**Status**: ✅ Fully Restored (January 2025)

The devotee management system provides comprehensive functionality for managing temple community members and their spiritual journeys:

### Core Features
- **Devotee Registration**: Complete registration form with personal, address, and spiritual information
- **Family Members Management**: Enhanced functionality to add multiple family members with names, relationships, and spiritual details (rashi, nakshatra, gotra). Family member fields include: Name (required), Relation (required), Rashi (optional), Nakshatra (optional), and Gotra (optional)
- **Devotee Profiles**: Detailed profiles including rashi, nakshatra, gotra, and preferences
- **Spiritual Journey Tracking**: Activity logging, achievements, levels, and progress monitoring
- **Admin Management**: Full CRUD operations for devotee management through admin panel

### Database Schema
- `devotees` table: Complete devotee information and metadata
- `devoteeAchievements` table: Spiritual achievements and milestones
- `devoteeLevels` table: Spiritual progression levels
- `devoteeBadges` table: Recognition system for accomplishments

### API Endpoints
- `GET/POST/PUT/DELETE /api/devotees` - Core CRUD operations
- `GET /api/devotees/search/:query` - Search functionality
- `GET /api/devotees/group/:group` - Group-based filtering
- Spiritual achievement and level management endpoints

### Frontend Components
- `DevoteeRegistrationPage`: User registration interface
- `DevoteeDashboard`: Personal devotee dashboard with journey tracking
- `DevoteesManager`: Admin interface for devotee management

### Integration Points
- Connected with seva booking system for devotee-specific services
- Integrated with donation tracking for devotee contribution history
- Links to spiritual activity system for progress monitoring

## Enhanced Welcome Screen System

**Status**: ✅ Completed (January 2025)

A sophisticated animated welcome screen that greets first-time visitors with spiritual content and smooth animations:

### Core Features
- **Animated Spiritual Quotes**: Rotating collection of 8+ Sanskrit/English spiritual quotes with smooth transitions
- **Dynamic Visual Effects**: Floating spiritual icons (Flower, Sun, Heart, Star) with particle effects
- **Progressive Animation Sequence**: Carefully timed entrance animations for all elements
- **First-Visit Detection**: localStorage-based system to show welcome screen only for new visitors
- **Enhanced Typography**: Gradient text effects with Sanskrit welcome message
- **Interactive Entry**: "Enter Sacred Space" button with glow effects and rotating icons

### Technical Implementation
- **Framer Motion**: Advanced animation library for smooth transitions and effects
- **Performance Optimized**: Efficient particle system and optimized animation loops
- **Responsive Design**: Adapts beautifully to mobile, tablet, and desktop screens
- **Accessibility Friendly**: Reduced motion support and proper contrast ratios
- **LocalStorage Integration**: Persistent first-visit tracking without server dependency

### Visual Design Elements
- **Color Scheme**: Orange/amber/yellow gradient theme matching temple aesthetics
- **Sanskrit Typography**: Proper Devanagari script rendering for authentic spiritual text
- **Glassmorphism Effects**: Backdrop blur and transparency for modern visual appeal
- **Particle System**: 12+ floating particles with organic movement patterns
- **Icon Animation**: Rotating, scaling, and path-following animations for spiritual symbols

### User Experience
- **5-second Quote Rotation**: Optimal timing for reading and comprehension
- **Smooth Transitions**: 0.8-second fade transitions between quotes
- **Progressive Revelation**: Elements appear in sequence over 3+ seconds
- **Intuitive Interaction**: Single-click entry with clear call-to-action

## Enhanced Authentication System

**Status**: ✅ Completed (September 2025)

A comprehensive flexible authentication system supporting multiple login methods:

### Core Features
- **Flexible Login Options**: Users can authenticate using either email address or phone number
- **Dual Authentication Methods**: Support for both password-based and OTP (One-Time Password) authentication
- **Enhanced User Registration**: Optional email/phone fields with password or OTP verification
- **Secure OTP Management**: Time-limited OTPs with configurable expiry, attempt limits, and cleanup
- **Multi-Channel OTP Delivery**: Placeholder system supporting both SMS and email OTP delivery

### Database Schema
- **Enhanced Users Table**: Modified to support optional email/phone with mobile verification fields
- **OTP Verification Table**: Dedicated table for OTP management with expiry, attempts, and usage tracking
- **Flexible Validation**: Schema supports users with only email, only phone, or both contact methods

### API Endpoints
- `POST /api/users/register` - Enhanced registration supporting flexible contact methods
- `POST /api/users/login` - Enhanced login with password/OTP method selection
- `POST /api/users/request-otp` - OTP generation and delivery for login/register/reset
- `POST /api/users/verify-otp` - OTP verification and authentication completion

### Frontend Components
- **EnhancedAuthPage**: Comprehensive authentication interface with tabbed login/registration
- **OTP Verification Flow**: Step-by-step OTP entry and verification interface
- **Updated Auth Hook**: Enhanced useUserAuth with OTP request/verification methods
- **Flexible Form Validation**: Dynamic validation based on selected authentication method

### Security Features
- **Rate Limiting**: Maximum OTP attempts (3) and automatic cleanup of expired OTPs
- **Time-Limited OTPs**: 10-minute expiry window for all OTP codes
- **Format Validation**: Automatic detection and validation of email vs phone number formats
- **Session Management**: Secure session handling for both password and OTP-based authentication

### Social Media Login Integration

**Status**: ✅ Completed (October 2025)

Added social media login functionality using Replit Auth, providing users with quick authentication options through OAuth providers while preserving all existing email/phone/OTP authentication.

#### Core Features
- **Multiple OAuth Providers**: Support for Google, GitHub, X (Twitter), Apple, and email/password login through Replit Auth
- **Unified Session Management**: Shared session middleware for both legacy auth and social login
- **Account Linking**: Automatic linking of social login accounts to existing temple user accounts via email matching
- **Dual Authentication Systems**: Legacy email/phone/OTP auth and social login coexist seamlessly

#### Database Schema
- **replit_auth_users Table**: Stores OAuth user profiles (id, email, firstName, lastName, profileImageUrl)
- **sessions Table**: Unified PostgreSQL session store for both authentication systems
- **Account Linking**: linkedUserId field connects OAuth users to existing temple user accounts

#### API Endpoints
- `GET /api/replit/login` - Initiates OAuth flow with Replit Auth
- `GET /api/replit/callback` - OAuth callback handler
- `GET /api/replit/user` - Returns authenticated OAuth user profile
- `POST /api/replit/logout` - OAuth logout handler

#### Frontend Components
- **EnhancedAuthPage**: Updated with social login button and provider information
- **useAuth Hook**: New hook for Replit Auth state management
- **useUserAuth Hook**: Existing hook for legacy authentication (preserved)

#### Technical Implementation
- **OpenID Connect**: OAuth 2.0 implementation using openid-client library
- **Passport.js Integration**: Both local (email/OTP) and OpenID strategies use same session
- **Shared Session Middleware**: Single PostgreSQL session store prevents session conflicts
- **Graceful Degradation**: Server runs with legacy auth only if Replit env vars are missing

#### Environment Variables
Social login requires the following Replit-specific environment variables:
- `REPLIT_DOMAINS`: Comma-separated list of domains (e.g., "myapp.repl.co,myapp.replit.app")
- `REPL_ID`: Unique Replit project identifier (automatically provided in Replit environment)
- `SESSION_SECRET`: Shared secret for session encryption (used by both auth systems)

**Note**: If REPLIT_DOMAINS or REPL_ID are not configured, the server will start normally with only the legacy authentication system (email/phone/OTP) enabled. Social login features will be unavailable but all other functionality remains intact.

#### Security Features
- **Secure Session Storage**: PostgreSQL-backed sessions with 7-day expiry
- **Session Isolation**: Separate cookie management prevents auth conflicts
- **Automatic Account Linking**: Secure email-based account association
- **OAuth Token Management**: Access and refresh token handling for OAuth flows

## Mobile Gesture-Based Navigation System

**Status**: ✅ Completed (January 2025)

A comprehensive mobile navigation system that provides intuitive gesture-based controls and mobile-optimized interface:

### Core Features
- **Swipe Gesture Navigation**: Left/right swipe gestures to navigate between app sections (Home, Devotees, Sevas, Donations, Events, Live Stream, Gallery, Admin)
- **Mobile-Only Interface**: Navigation components only appear on mobile devices (< 768px width)
- **Touch-Friendly Design**: Optimized touch targets (44px minimum), improved form inputs, and visual feedback
- **Mobile Header**: Fixed header with hamburger menu, current section indicator, and route progress
- **Side Navigation Menu**: Slide-out menu with visual indicators for active sections
- **Bottom Navigation Dots**: Progress indicators showing current section position

### Technical Implementation
- **useGestureNavigation Hook**: Custom React hook for gesture detection and navigation
- **Mobile Detection**: Responsive design that activates only on mobile devices
- **Touch Event Handling**: Advanced touch event management with velocity and threshold detection
- **Visual Feedback**: Touch animations, gesture indicators, and smooth transitions
- **Performance Optimized**: Efficient event handling and conditional rendering

### Navigation Routes
- Supports 8 main app sections with circular navigation
- Swipe right: Previous section | Swipe left: Next section
- Configurable swipe thresholds and velocity detection
- First-time user gesture tutorial with demo overlay

### Mobile-Specific Optimizations
- **CSS Optimizations**: Mobile-specific styles for touch targets, form inputs, and scrolling
- **Accessibility**: High contrast mode, reduced motion support, and screen reader optimization
- **Performance**: Efficient touch event handling and smooth animations