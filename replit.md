# Project Documentation

## Overview

This is a full-stack notification management system built with React (frontend), Express.js (backend), and PostgreSQL (database). The application provides an admin dashboard for managing and reviewing notifications with real-time updates. The system supports user authentication through Firebase, real-time status tracking, and comprehensive notification management with approval/rejection workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Shadcn UI with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **State Management**: React Query (TanStack Query) for server state management
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Module System**: ESM (ES Modules)
- **Development**: Hot reload with Vite integration for full-stack development

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database serverless
- **Schema Management**: Drizzle Kit for migrations and schema management
- **In-Memory Storage**: Fallback MemStorage implementation for development
- **Real-time Database**: Firebase Realtime Database for user status tracking

### Authentication and Authorization
- **Primary Auth**: Firebase Authentication
- **User Management**: Custom user schema with roles (admin/user)
- **Session Management**: Firebase auth state persistence
- **Real-time Status**: Firebase Realtime Database for online/offline tracking

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL for primary data storage
- **Firebase**: Authentication, Firestore, and Realtime Database services

### UI and Styling
- **Shadcn UI**: Pre-built component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Date-fns**: Date manipulation with Arabic locale support

### Development Tools
- **Drizzle Kit**: Database schema management and migrations
- **Vite**: Development server and build tool with React plugin
- **TypeScript**: Type safety across the entire stack
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Third-party Libraries
- **React Hook Form**: Form state management with Zod validation
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing
- **Class Variance Authority**: Type-safe CSS class variants
- **CMDK**: Command palette component
- **Embla Carousel**: Carousel component library