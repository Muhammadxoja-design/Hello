# School Management System (Maktab Boshqaruv Tizimi)

## Overview

This is a full-stack school management system built with React, Express.js, and SQLite. The application provides a dashboard for managing student information, classes, and school statistics. It features a modern UI with dark/light mode support and uses Uzbek language for the interface. The system allows users to view student details, filter by various criteria, and manage school data through a clean, responsive web interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Dashboard, Students, Classes, and About
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack React Query for server state management and data fetching
- **Theme System**: Custom theme provider supporting light/dark modes with CSS variables
- **Component Structure**: Modular component architecture with reusable UI components in `/components/ui`

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for people management (`/api/people`, `/api/classes`, `/api/stats`)
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Vite middleware integration for hot module replacement in development

### Data Storage Solutions
- **Primary Database**: SQLite using better-sqlite3 for local file-based storage
- **ORM**: Drizzle ORM for type-safe database operations and query building
- **Schema Management**: Shared schema definitions between client and server using Drizzle and Zod
- **Data Structure**: People table with comprehensive student information including personal details, documents, and class assignments
- **Initial Data**: Sample data seeding for development and testing purposes

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Basic session handling setup with connect-pg-simple (configured but not actively used)
- **Security**: CORS and basic request validation through Zod schemas

## External Dependencies

### UI and Styling
- **Radix UI**: Complete set of accessible UI primitives for React
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Font Awesome**: Additional icons via CDN integration
- **Google Fonts**: Inter font family for modern typography

### State Management and Data Fetching
- **TanStack React Query**: Server state synchronization and caching
- **React Hook Form**: Form state management with Zod validation
- **Zod**: Runtime type validation and schema definition

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer

### Database and ORM
- **Better SQLite3**: Fast, synchronous SQLite database driver
- **Drizzle ORM**: Type-safe SQL query builder and ORM
- **Drizzle Kit**: Migration and schema management tools

### Runtime and Environment
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework for Node.js
- **TSX**: TypeScript execution environment for development
- **Wouter**: Minimalist client-side routing library