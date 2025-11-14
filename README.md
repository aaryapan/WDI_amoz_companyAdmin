# AMOZ Admin Panel

Production-ready React 18 + TypeScript admin panel built with WDI coding standards.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety (strict mode)
- **Redux Toolkit** - State management with RTK Query for API calls
- **React Router DOM** - Client-side routing
- **Context API** - Global UI state (theme, auth, notifications)
- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── app/                 # Redux store configuration
│   ├── store.ts
│   └── hooks.ts
├── features/            # Feature-based modules
│   └── auth/
│       ├── components/
│       ├── api/
│       │   └── authApi.ts
│       └── slices/
├── contexts/            # React Context providers
│   ├── ThemeContext.tsx
│   ├── AuthContext.tsx
│   └── AppContext.tsx
├── components/          # Shared UI components
│   ├── ui/             # Radix UI wrappers
│   └── layout/         # Header, Sidebar
├── hooks/              # Reusable hooks
├── types/              # TypeScript types
├── utils/              # Helpers and constants
├── pages/              # Route-level pages
├── Routes/
│   ├── nav.ts         # Navigation metadata
│   └── routes.ts      # Route definitions
└── styles/
    ├── theme.ts
    └── globals.css
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Code Standards

- **TypeScript strict mode** enabled - no `any` types
- **Absolute imports** via `@/...` from `src/`
- **One component per file**
- **Functional components** with typed props
- **RTK Query** for all server state
- **Context API** for theme/auth/notifications
- **Radix UI** primitives wrapped in `components/ui/*`
- **Code-split** route pages via `React.lazy`

# WDI_amoz_companyAdmin
