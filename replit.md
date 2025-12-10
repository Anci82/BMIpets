# Pet BMI Calculator

## Overview

A cute, playful web application that calculates BMI for pets including dogs, cats, birds, and rabbits. The app features a kawaii-inspired design with Pixar-style animal icons, pastel color schemes, and a friendly user experience aimed at pet lovers. Users select their pet type, enter weight and age, and receive health-conscious BMI feedback with delightful animations and encouraging messages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state, React useState for local state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (New York style variant) built on Radix UI primitives
- **Build Tool**: Vite with React plugin and custom Replit plugins

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Build**: esbuild for production bundling with selective dependency bundling

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using Drizzle's table definitions
- **Validation**: Zod schemas generated via drizzle-zod for type-safe validation
- **Development Storage**: In-memory storage class (`MemStorage`) available for development/testing

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # UI components (custom + shadcn/ui)
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities and query client
│   │   └── pages/        # Page components
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared types and schemas
│   └── schema.ts     # Drizzle schema definitions
└── attached_assets/  # Static assets (animal icons)
```

### Design System
- **Typography**: Fredoka (playful headings) + Inter (form labels)
- **Color Palette**: Pastel pinks, lavenders, and warm tones with HSL CSS variables
- **Components**: Rounded corners, soft shadows, kawaii aesthetic
- **Theming**: Dark mode support via CSS class toggle

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations and schema push (`npm run db:push`)

### Frontend Libraries
- **@tanstack/react-query**: Async state management
- **Radix UI**: Accessible component primitives (dialog, select, tooltip, etc.)
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management
- **embla-carousel-react**: Carousel component

### Backend Libraries
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store

### Build & Development
- **Vite**: Development server with HMR
- **esbuild**: Production server bundling
- **tsx**: TypeScript execution for development
- **@replit/vite-plugin-***: Replit-specific development tools

### External Fonts
- Google Fonts: Fredoka and Inter loaded via CDN in `client/index.html`