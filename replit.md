# Overview

This is a school admissions management system for Greenwood Elementary Academy, built as a full-stack web application. The system provides a modern, responsive interface for prospective families to learn about programs, submit applications, and interact with an AI-powered chatbot assistant. It includes both public-facing pages for families and administrative functionality for managing applications and inquiries.

The application serves as a comprehensive digital platform for elementary school admissions, featuring program information, application management, inquiry tracking, and automated assistance through AI integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and dark mode support
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reloading with Vite integration in development mode

## Database and ORM
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Data Models**: Schools, Programs, Students, Applications, Inquiries, and Chat Logs
- **Validation**: Drizzle-Zod integration for runtime schema validation

## AI Integration
- **Provider**: Google Gemini AI (gemini-2.5-flash model)
- **Use Case**: Intelligent chatbot for answering school admissions questions
- **Context Awareness**: School-specific information and programmatic responses
- **Session Management**: Chat logs stored in database for conversation history

## Data Storage Strategy
- **Production**: PostgreSQL database with connection pooling
- **Development**: In-memory storage implementation for rapid development
- **Session Management**: PostgreSQL sessions with connect-pg-simple
- **File Storage**: Static assets served through Vite in development, built assets in production

## Authentication and Security
- **Session-based**: Express sessions with PostgreSQL store
- **CORS**: Configured for cross-origin requests with credentials
- **Input Validation**: Zod schemas for request/response validation
- **Error Boundaries**: React error boundaries with runtime error overlay in development

## Responsive Design Strategy
- **Mobile-First**: Tailored mobile experience with bottom navigation
- **Desktop Enhancement**: Top navigation and expanded layouts for larger screens
- **Component Flexibility**: Responsive UI components with consistent design system
- **Touch Optimization**: Mobile-friendly interactions and touch targets

# External Dependencies

## Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build system
- **express**: Web application framework for Node.js backend
- **drizzle-orm**: Type-safe ORM for PostgreSQL database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database

## UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Feather-inspired icon library

## State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation

## AI and External Services
- **@google/genai**: Google Gemini AI integration for chatbot functionality
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Development and Build Tools
- **typescript**: Static type checking for JavaScript
- **vite**: Fast build tool and development server
- **drizzle-kit**: Database migration and introspection toolkit
- **esbuild**: Fast JavaScript bundler for production builds

## Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling integration
- **@replit/vite-plugin-dev-banner**: Development environment banner

## Date and Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: Secure URL-friendly unique string ID generator