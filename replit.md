# MindTrack Mental Health Platform

## Overview

MindTrack is a comprehensive mental health tracking platform designed to connect healthcare providers with their patients through digital monitoring and reflection tools. The application features two distinct portals: a provider dashboard for healthcare professionals to monitor patient progress and risk levels, and a patient interface for daily reflection and mood tracking. The system emphasizes data-driven mental health care with real-time patient monitoring, risk assessment, and progress visualization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using React with TypeScript, leveraging modern development patterns and tools:

- **Framework**: React 18 with TypeScript for type safety and component-based architecture
- **Routing**: Wouter for lightweight client-side routing with multiple portal support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular component architecture with shared UI components and page-specific layouts

### Backend Architecture
The server implements a RESTful API using Express.js with TypeScript:

- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful endpoints with clear separation between provider and patient operations
- **Data Layer**: Abstract storage interface with in-memory implementation for development
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Tools**: Hot reload with Vite middleware integration and request logging

### Data Storage Solutions
The application uses a flexible data persistence strategy:

- **ORM**: Drizzle ORM for type-safe database operations with PostgreSQL dialect
- **Schema Definition**: Centralized schema definitions with Zod validation
- **Database**: PostgreSQL configured through Neon Database serverless connection
- **Development Storage**: In-memory storage implementation for rapid prototyping and testing
- **Migrations**: Drizzle Kit for database schema migrations and version control

### Authentication and Authorization
The platform implements role-based access control:

- **Provider Authentication**: Invite code-based login system for healthcare professionals
- **Patient Registration**: Simple email-based signup with onboarding flow
- **Role Management**: User roles ("provider", "user") with appropriate access controls
- **Session Management**: Client-side storage with localStorage for demo purposes

### Data Models and Relationships
The system defines clear entity relationships:

- **Users**: Core user entity supporting both providers and patients
- **Patients**: Patient profiles linked to users with provider associations and risk flags
- **Reflections**: Daily mood and gratitude tracking entries with 1-5 mood scale
- **Sessions**: Therapy session records with activities and 1-10 mood ratings
- **Onboarding**: Patient preference and goal tracking data

### External Dependencies

- **Database**: Neon Database PostgreSQL serverless for production data persistence
- **UI Components**: Radix UI for accessible, unstyled component primitives
- **Styling**: Tailwind CSS for utility-first styling with custom design tokens
- **Charts**: Recharts for data visualization and progress tracking
- **Form Handling**: React Hook Form with Hookform/resolvers for validation
- **Date Handling**: date-fns for date manipulation and formatting
- **Development**: Replit-specific plugins for runtime error handling and debugging