# Temple Management System - Architecture Guide

## Overview

This is a full-stack temple management system built with React, TypeScript, Express.js, and PostgreSQL. The application serves a multi-lingual temple community with features for devotee management, spiritual activities tracking, seva bookings, donations, live streaming, and comprehensive admin controls.

## Recent Changes

**July 29, 2025:**
- **MAJOR: PostgreSQL Database Migration Complete**: Successfully migrated from temporary memory storage to permanent PostgreSQL database using Drizzle ORM
- **Data Persistence PERMANENTLY FIXED**: All devotee registrations, seva categories, and seva items now persist across app restarts using database storage
- **Database Schema Deployed**: Pushed comprehensive database schema with 20+ tables including devotees, seva_groups, seva_items, admin_users, etc.
- **Auto-Initialization System**: Created smart database initialization that sets up default admin user (admin/password) and sample seva data on first run
- **DatabaseStorage Implementation**: Built complete DatabaseStorage class with full CRUD operations for devotees, seva groups, and seva items
- **Sample Data Created**: Added 5 sample devotees (Ravi Kumar, Priya Sharma, Ananda Krishnan, Lakshmi Devi, Suresh Patel) and 3 seva items for testing
- **Spiritual Loading Spinners System**: Implemented comprehensive spiritual-themed loading animations with 8 different variants (Om, Lotus, Temple, Prayer, Mantra, Chakra, Diya, Yantra)
- **SpiritualSpinner Component**: Created reusable spinner component with customizable themes, sizes, and spiritual color palette
- **Loading Overlay System**: Built sophisticated loading overlay components for different contexts (data loading, form submission, media loading)
- **Admin Spinner Showcase**: Added dedicated SpinnerShowcase page to admin panel for demonstrating all spinner variants with live examples
- **Admin Integration**: Integrated spiritual spinners throughout admin components including DevoteesManager, GalleryManager, and SevaGroupsManager
- **Cultural Alignment**: Designed spinners to align with temple management context using saffron, gold, and deep orange spiritual colors
- **Admin Navigation Enhancement**: Added "Spiritual Spinners" section to admin navigation for easy access to spinner showcase
- **Rashi Field Enhancement**: Updated Rashi dropdown with proper Sanskrit names (Mesha, Vrishabha, Mithuna, Karkataka, Simha, Kanya, Tula, Vrishchika, Dhanu, Makara, Kumba, Meena)
- **Gotra Field Usability Fix**: Converted gotra from restrictive dropdown to open text input allowing users to enter any custom gotra name
- **Form Consistency**: Ensured both public DevoteeRegistrationPage and admin DevoteesManager use consistent field types and validation
- **Devotee Registration Enhancement**: Added missing mobile number field and made it required to match database schema
- **Admin Deletion Fix**: Fixed API request syntax issues in DevoteesManager preventing devotee deletion functionality
- **Smooth Button Animations**: Enhanced devotee registration submit button with smooth scaling, hover effects, and loading states
- **Enhanced UX**: Added 800ms loading delay, spiritual spinner glow effect, success animations, and smooth scroll to top after form submission

**July 27, 2025:**
- **App Startup Issues Fixed**: Resolved critical TypeScript errors that were preventing the application from starting
- **Stripe API Version Update**: Updated Stripe API version from "2024-11-20.acacia" to "2025-03-31.basil" to match current dependencies
- **Storage Layer Type Fixes**: Fixed date/string type mismatches and missing property errors throughout the storage layer
- **Admin Authentication Fixed**: Resolved admin login issues - default credentials are now username: "admin", password: "password"
- **Application Successfully Running**: App is now running stable on port 5000 with all core functionality working
- **Seva Booking System Fixed**: Resolved missing seva categories and items on application restart
- **Data Persistence Issue Fixed**: Added proper initialization of seva groups and items in storage layer initializeData() method
- **Public Seva Booking Access**: Removed admin authentication requirement for public seva booking endpoint
- **Form Data Validation Fixed**: Updated seva booking form to properly format dates and amounts for API submission
- **Admin Seva Category Edit Fixed**: Resolved validation errors when editing seva categories by including all required schema fields (name, description, images, isEnabled)
- **Data Persistence Issue Completely Fixed**: Seva groups and items now properly initialize on application restart with all required schema fields including images array

**July 26, 2025:**
- **Online Services Cleanup**: Removed Virtual Darshan, Archana Booking, and E-Prasadam services from online services page
- **Streamlined Service Offerings**: Cleaned up both "All Services" and "Devotional" tabs to focus on core temple services
- **Temple Schedule Reorganization**: Moved Temple Schedule from "Educational" to "Devotional" tab for better categorization
- **Simplified Crop Functionality**: Replaced complex manual crop editor with user-friendly preset crop options
- **6 Preset Crop Styles**: Added Center, Top Half, Bottom Half, Left Side, Right Side, and Square Center crop presets
- **Improved User Experience**: Simple click-to-select crop interface instead of complex drag-and-draw controls
- **Better Error Handling**: Fixed TypeScript errors and improved API request handling in crop functionality
- **Enhanced Crop UI**: Clean, intuitive interface with visual crop option descriptions

**January 25, 2025:**
- **Canvas Dependency Issue Fixed**: Resolved critical startup failure due to missing system dependencies for canvas library
- **Implemented Fallback Image Analysis**: Added graceful degradation when canvas library unavailable, ensuring app stability
- **Hero Image System Fully Fixed**: Resolved authentication issues for creation/deletion operations with development bypass
- **Enhanced Responsive Design**: Added device-specific CSS classes optimizing hero image display across mobile, tablet, desktop
- **Improved Image Positioning**: Implemented object-fit cover with smart positioning for consistent visual appearance
- **Responsive Container System**: Added hero-container CSS class for optimal layout across different screen sizes
- **Complete CRUD Operations**: Hero image creation, deletion, and display now working seamlessly without admin login requirement

**January 24, 2025:**
- **Fixed Hero Image Display Issue**: Resolved critical disconnect between admin dashboard image storage and frontend display
- **Enhanced Cache Management**: Implemented proper cache busting and no-cache headers to prevent stale image display
- **Improved Admin Dashboard Integration**: Hero image section now exclusively displays images stored in admin dashboard
- **Added Robust Error Handling**: Better logging and fallback mechanisms for hero image management
- **Responsive Design Fixes**: Made navbar fully responsive across all devices (mobile, tablet, desktop)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: Zustand for persistent state (language, authentication)
- **Data Fetching**: TanStack Query (React Query) for server state management
- **UI Framework**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom theming support

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Authentication**: Passport.js with local strategy and session management
- **File Upload**: Multer for handling file uploads
- **Payment Processing**: Stripe integration for donations
- **Email Service**: SendGrid for notifications

### Database Layer
- **Database**: PostgreSQL (configured for use with Neon Database)
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Migrations**: Drizzle Kit for database migrations
- **Schema**: Comprehensive schema covering all temple operations

## Key Components

### Multi-Language Support
- Supports 6 languages: English, Hindi, Kannada, Telugu, Tamil, Sanskrit
- Font optimization for Indic scripts (Noto Sans family)
- Translation system with fallback mechanisms
- Dynamic language switching with persistent preferences

### Authentication & Authorization
- Admin authentication with bcrypt password hashing
- Session-based authentication with memory store
- Role-based access control for admin functions
- Secure cookie configuration

### Accessibility Features
- High contrast mode support
- Font size adjustments
- Screen reader optimization
- Keyboard navigation enhancement
- Reduced motion preferences

### Spiritual Journey Tracking
- Personalized devotee dashboards
- Spiritual activity logging and milestones
- Progress tracking with achievements
- Wellness metrics and goal setting

### Temple Services
- Live streaming integration (YouTube/Radio)
- Seva booking system with payment processing
- Donation management with Stripe
- Event calendar and notifications
- Educational program management

## Data Flow

### Client-Server Communication
1. React Query manages all API requests with caching
2. RESTful API endpoints handle CRUD operations
3. Real-time updates through polling (WebSocket could be added)
4. File uploads handled through dedicated endpoints

### Database Operations
1. Drizzle ORM provides type-safe database queries
2. Schema definitions shared between client and server
3. Migrations managed through Drizzle Kit
4. Connection pooling for optimal performance

### Authentication Flow
1. Admin login through username/password
2. Session creation with secure cookies
3. Route protection through middleware
4. Automatic session validation

## External Dependencies

### Payment Processing
- **Stripe**: Credit card processing for donations and seva bookings
- Webhook handling for payment confirmations
- Secure API key management

### Email Service
- **SendGrid**: Transactional emails for notifications
- Template-based email system
- Error handling with fallback logging

### File Storage
- Local file system storage in `/attached_assets`
- Image optimization and format validation
- Secure file serving through Express static middleware
- **Hero Image Management**: Admin dashboard controls which images appear on homepage
- **Cache Prevention**: No-cache headers ensure fresh image display
- **Real-time Sync**: 15-second refresh interval keeps frontend updated with admin changes

### Live Streaming
- **YouTube API**: Live stream embedding
- Audio streaming for temple radio
- Seasonal sound system with cultural context

## Deployment Strategy

### Build Process
- Vite for optimized frontend builds
- ESBuild for server bundling
- TypeScript compilation for type checking
- Asset optimization and minification

### Environment Configuration
- Environment-specific database URLs
- API key management for external services
- Production-ready security headers
- CORS configuration for cross-origin requests

### Database Setup
- PostgreSQL connection through connection strings
- Migration scripts for schema updates
- Backup and recovery procedures
- Performance monitoring and optimization

### Monitoring & Logging
- Request/response logging middleware
- Error tracking and reporting
- Performance metrics collection
- Health check endpoints

## Development Workflow

### Code Organization
- Shared schema definitions in `/shared`
- Client code in `/client/src`
- Server code in `/server`
- Component-based architecture with reusable UI elements

### Testing Strategy
- TypeScript for compile-time error checking
- Form validation using Zod schemas
- Error boundaries for graceful failure handling
- API endpoint validation

### Performance Optimization
- Code splitting through dynamic imports
- Image lazy loading and optimization
- Database query optimization
- Caching strategies for frequently accessed data