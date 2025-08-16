# Temple Management System - Compressed Guide

## Overview

This is a full-stack temple management system designed to serve a multi-lingual temple community. It provides features for seva bookings, donations, live streaming, and comprehensive administrative controls. The project aims to integrate various aspects of temple operations into a streamlined digital platform, enhancing community engagement and administrative efficiency.

**IMPORTANT**: All devotee management functionality has been completely removed from the system as per user requirements. The system now focuses on general temple operations without devotee-specific features.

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