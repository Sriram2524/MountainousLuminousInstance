# Overview

This is a modern e-commerce product page application built with React and Express, specifically designed for showcasing Manuka honey products. The application features a sophisticated UI with product galleries, flavor profiles, certification displays, and interactive purchase options. It uses a full-stack architecture with a React frontend styled using Tailwind CSS and shadcn/ui components, backed by an Express server with PostgreSQL database integration via Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for client-side routing (lightweight React router alternative)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in shadcn/ui components
- **Date Handling**: date-fns for date manipulation and formatting

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with /api prefix for all endpoints
- **Middleware**: Custom logging middleware for API request/response tracking
- **Development**: tsx for TypeScript execution in development, esbuild for production builds

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema Management**: Centralized schema definitions in shared/schema.ts
- **Migrations**: Drizzle-kit for database schema migrations
- **Development Storage**: In-memory storage implementation for rapid prototyping

## Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **User Schema**: Basic user table with username/password authentication
- **Type Safety**: Zod schemas for user input validation and type inference

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom color system and design tokens
- **Radix UI**: Headless UI component primitives for accessibility and behavior
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component for image galleries

### Development Tools
- **Vite**: Fast build tool with React plugin and runtime error overlay
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer for cross-browser compatibility

### Utilities and Libraries
- **clsx & tailwind-merge**: Utility for conditional CSS class composition
- **class-variance-authority**: Type-safe variant API for component styling
- **cmdk**: Command palette component for search functionality
- **nanoid**: URL-safe unique ID generator

The application follows a component-driven architecture with clear separation between presentation (UI components), business logic (hooks and utilities), and data management (storage layer). The codebase emphasizes type safety throughout with TypeScript and Zod validation, ensuring robust data handling from frontend forms to database operations.