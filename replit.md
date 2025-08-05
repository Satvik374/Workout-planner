# Overview

This is a full-stack fitness and wellness application built with React and Express. The app provides personalized workout recommendations, nutrition planning, and progress tracking. Users complete an onboarding process to receive customized fitness plans based on their goals (lose weight, get fitter, gain muscle), fitness level, age, and interests. The application features a modern mobile-first interface with workout players, meal planning, and comprehensive progress analytics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for interactive animations and transitions

The frontend follows a component-based architecture with clear separation between pages, reusable components, and UI primitives. The app uses a mobile-first responsive design optimized for fitness tracking on mobile devices.

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with JSON responses
- **Data Storage**: In-memory storage with interface abstraction for future database integration
- **Schema Validation**: Zod schemas for type-safe data validation
- **Development**: Hot reload with Vite middleware integration

The backend implements a clean storage abstraction pattern, making it easy to switch from in-memory storage to a persistent database solution.

## Data Storage Solutions
- **Current**: In-memory storage with seeded data for development
- **Planned**: PostgreSQL with Drizzle ORM for production
- **Schema**: Defined shared schemas for users, workouts, meal plans, and workout sessions
- **Session Management**: Basic session tracking for workout completion and user stats

The application is designed with database migration in mind, using Drizzle ORM configurations and schema definitions that can easily connect to PostgreSQL.

## Authentication and Authorization
- **Current**: Simple user identification via localStorage
- **Session Management**: Basic user session tracking without authentication
- **Data Access**: Direct API access with user ID parameters
- **Security**: Minimal security implementation suitable for demo/development

The current implementation focuses on functionality over security, making it suitable for development and demonstration purposes.

# External Dependencies

## Core Frontend Libraries
- **React Ecosystem**: React 18 with react-dom, react-router via Wouter
- **State Management**: TanStack React Query for server state and caching
- **UI Framework**: Radix UI primitives providing accessible component foundations
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Forms**: React Hook Form with Hookform Resolvers for form management
- **Animations**: Framer Motion for smooth animations and transitions

## Backend Dependencies
- **Server Framework**: Express.js for HTTP server and middleware
- **Database Tools**: Drizzle ORM with PostgreSQL dialect for future database integration
- **Validation**: Zod for runtime type checking and schema validation
- **Development**: tsx for TypeScript execution, esbuild for production builds
- **Database Driver**: @neondatabase/serverless for PostgreSQL connectivity

## Development and Build Tools
- **Build System**: Vite for fast development and optimized production builds
- **TypeScript**: Full TypeScript support across frontend and backend
- **Code Quality**: ESBuild for fast compilation and bundling
- **Development**: Hot module replacement and error overlays for development experience

## Optional Integrations
- **Replit Integration**: Cartographer plugin and development banner for Replit environment
- **Error Handling**: Runtime error modal plugin for development debugging
- **Asset Management**: Shared assets directory with alias support

The application is designed to be lightweight and focused, with minimal external dependencies while maintaining modern development practices and user experience standards.