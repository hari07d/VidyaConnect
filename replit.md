# Temple Management System - Architecture Guide

## Overview

This is a full-stack temple management system built with React, TypeScript, Express.js, and PostgreSQL. The application serves a multi-lingual temple community with features for devotee management, spiritual activities tracking, seva bookings, donations, live streaming, and comprehensive admin controls.

## Recent Changes

**July 31, 2025:**
- **Seva Item Duplicate Prevention System Implemented**: Added comprehensive validation to prevent duplicate seva items within the same group
- **Database Cleanup**: Removed existing duplicate seva items (duplicate "Panchamrutha" and "Rangapooje" entries) to ensure data integrity
- **Enhanced Validation Logic**: Created `getSevaItemByNameAndGroup()` method for duplicate checking during both creation and updates
- **Improved Error Handling**: Added specific HTTP 409 Conflict responses for duplicate detection with clear error messages
- **Cascade Deletion System**: Enhanced seva group deletion to automatically remove associated seva items, maintaining referential integrity
- **Comprehensive Testing**: Verified duplicate prevention works correctly - blocks duplicates and allows unique items
- **API Enhancement**: Updated seva item creation and update endpoints with proper duplicate validation and error responses
- **Gallery Management System Fixed**: Resolved critical database integration issues that were preventing gallery functionality from working
- **Gallery API Implementation**: Successfully implemented full CRUD operations for gallery management with proper PostgreSQL database integration
- **Gallery Database Schema**: Added complete database methods for gallery items including creation, retrieval, and deletion operations
- **Gallery Error Resolution**: Fixed "Failed to execute 'fetch' on 'Window': 'proxy://gallery' is not a valid HTTP method!" error that was blocking gallery management
- **Database Storage Enhancement**: Updated DatabaseStorage class with proper gallery methods replacing stub implementations with functional database operations

**July 29, 2025:**
- **CRITICAL: Database Migration Data Loss Fully Resolved**: Successfully completed PostgreSQL database migration with permanent storage and restored all missing data
- **Complete Data Restoration**: Successfully restored all lost data including devotees, seva categories, seva items, and admin user information
- **Hero Images API Fixed**: Resolved duplicate routes and missing DatabaseStorage methods - hero images now working correctly with 4 active images
- **13 Devotees Successfully Added**: Restored original 8 devotees plus 5 additional ones (Shrihari, Shachidevi, Madhusudan, Geetha, Srinidhi) with complete astrological details and proper devotee group classifications
- **5 Seva Categories Restored**: Puja Services, Donation Services, Educational Programs, Festival Services, and Spiritual Guidance
- **10 Seva Items Restored**: Complete seva offerings including Mahapuja (₹500), Abhishekam (₹300), Archana (₹100), Annadanam (₹1000), Temple Maintenance (₹200), Vedic Classes (₹150), Sanskrit Course (₹250), Diwali Celebration (₹750), Navaratri Services (₹600), and Personal Consultation (₹100)
- **4 Admin Users Available**: Default admin, temple_admin, head_priest, and admin_manager accounts are now active
- **Database Storage Implementation**: Complete DatabaseStorage class with full CRUD operations for all core entities
- **Permanent Data Persistence**: All devotee registrations, seva categories, seva items, and hero images now persist across app restarts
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