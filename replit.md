# Overview

This is a full-stack e-commerce application for "Liminara" - a premium beauty and cosmetics platform. The application features a React frontend with a modern UI built using shadcn/ui components with an elegant rose gold and mint theme, and an Express.js backend with MySQL database integration. The application includes core e-commerce functionality like product catalog, shopping cart, wishlist, user authentication, and order management for luxury beauty and skincare products.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Design System**: Liminara theme with soft pink, rose gold, mint green, and cream colors inspired by luxury cosmetics
- **Component Structure**: Modular components with separation between UI components, pages, and business logic

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: MySQL (configured for external database server)
- **Session Management**: Express sessions with PostgreSQL session storage
- **API Design**: RESTful API endpoints with proper error handling and validation
- **Payment Integration**: Razorpay for online payments
- **Development Setup**: Hot reload with Vite integration for full-stack development

## Database Schema
- **Users**: Authentication and profile management
- **Products**: Beauty and cosmetics catalog with categories, pricing, and inventory
- **Categories**: Product categorization system (serums, creams, cleansers, etc.)
- **Cart Items**: Shopping cart functionality with user sessions
- **Wishlist Items**: User wishlist management
- **Orders & Order Items**: Order processing and history
- **Product Reviews**: Customer reviews and ratings
- **Product Questions**: Customer questions and answers
- **Payments**: Payment transaction records with Razorpay integration
- **Contact Inquiries**: Customer support and inquiries
- **Sessions**: Server-side session storage

## Authentication & Authorization
- **Auth0 Integration**: Client-side Auth0 authentication with server session sync
- **User Management**: User registration, login, and profile management through Auth0
- **Protected Routes**: Client-side route protection based on authentication status
- **Session Storage**: Server-side session management for authenticated users

## Key Features
- **Product Catalog**: Browse beauty products with search, filtering, and categorization
- **Shopping Cart**: Add/remove items, quantity management, and checkout
- **Wishlist**: Save favorite products for later
- **Flash Deals**: Special ₹1 deals with countdown timers
- **Product Reviews**: Customer reviews and ratings system
- **Product Q&A**: Customer questions and answers
- **Responsive Design**: Mobile-first design with responsive navigation
- **Real-time Updates**: Optimistic updates and cache invalidation with React Query
- **Payment Integration**: Razorpay integration for secure online payments
- **COD Support**: Cash on Delivery payment option

# External Dependencies

## Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless database connection
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

## Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router
- **@radix-ui/***: Accessible UI primitives for components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **date-fns**: Date manipulation utilities

## Backend Libraries
- **express**: Web application framework
- **connect-pg-simple**: PostgreSQL session store
- **zod**: Schema validation
- **drizzle-zod**: Integration between Drizzle and Zod for validation

## Development Tools
- **vite**: Build tool and development server
- **typescript**: Type safety across the application
- **@replit/vite-plugin-***: Replit-specific development tools
- **esbuild**: Fast JavaScript bundler for production builds

## UI Components
The application uses a comprehensive set of shadcn/ui components including forms, dialogs, navigation, data display, and feedback components, all built on top of Radix UI primitives for accessibility.

## Theming & Customization

### Liminara Theme
The application features a sophisticated beauty and cosmetics inspired theme:
- **Color Palette**: Soft pink (dusty rose), rose gold, mint green, sage, and cream colors
- **CSS Variables**: Complete variable system in `client/src/index.css`
- **Luxury Aesthetic**: Inspired by premium cosmetics packaging and luxury beauty brands
- **Accessibility**: WCAG AA compliant color contrasts
- **Component Guidelines**: Elegant styling for product displays, hero sections, and navigation

The theme features:
- Soft mint background (hsl(180, 15%, 95%)) for a fresh, clean feel
- Dusty rose primary color (hsl(351, 27%, 75%)) for feminine elegance
- Rose gold accents (hsl(25, 35%, 68%)) for luxury touch
- Smooth gradients and transitions for premium feel
- Frosted glass effects and backdrop blur on cards and modals
- Playfair Display font for elegant headlines
- Inter font for clean, modern body text

Color Variables:
- --liminara-mint: Soft mint green for backgrounds
- --liminara-rose: Dusty rose for primary actions
- --liminara-rosegold: Rose gold for accents
- --liminara-cream: Warm cream for surfaces
- --liminara-sage: Soft sage for muted elements
- --liminara-charcoal: Elegant dark text color