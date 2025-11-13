# Project Structure

This document describes the organized folder structure of the React project.

## 📁 Folder Structure

```
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Navigation, Footer)
│   │   ├── features/        # Feature-specific components
│   │   │   └── figma/       # Figma-related components
│   │   └── ui/              # Reusable UI components (shadcn/ui)
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── constants/           # Constants and configuration values
│   ├── config/              # Configuration files (builder-registry, health-check)
│   ├── styles/              # Global styles
│   ├── assets/              # Static assets
│   │   ├── images/          # Image files
│   │   └── icons/           # Icon files
│   ├── App.tsx              # Main App component
│   └── main.tsx             # Application entry point
├── public/                  # Public static files
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── tailwind.config.js       # Tailwind CSS configuration
```

## 📂 Directory Descriptions

### `src/components/`
- **`layout/`**: Components that define the overall page structure
  - `Navigation.tsx` - Main navigation component
  - `Footer.tsx` - Footer component

- **`features/`**: Feature-specific components organized by functionality
  - `Hero.tsx` - Hero section component
  - `ProductCards.tsx` - Product card components
  - `ColorGallery.tsx` - Color gallery component
  - `FAQ.tsx` - FAQ component
  - `ContactSection.tsx` - Contact form section
  - And other feature components...

- **`ui/`**: Reusable UI components (shadcn/ui library)
  - All shadcn/ui components like Button, Card, Input, etc.
  - `utils.ts` - Re-exports utility functions

### `src/pages/`
Page-level components that represent different routes:
- `HomePage.tsx`
- `AboutPage.tsx`
- `ContactPage.tsx`
- `BlogPage.tsx`
- `BlogPostPage.tsx`
- `CalculatorPage.tsx`
- `ParticuliersPage.tsx`
- `ProfessionnelsPage.tsx`

### `src/hooks/`
Custom React hooks for reusable logic.

### `src/utils/`
Utility functions:
- `cn.ts` - Class name utility (clsx + tailwind-merge)

### `src/types/`
TypeScript type definitions and interfaces.

### `src/constants/`
Application constants and configuration values.

### `src/config/`
Configuration files:
- `builder-registry.tsx` - Builder.io component registry
- `health-check.js` - Health check script

### `src/styles/`
Global styles:
- `globals.css` - Global CSS styles and Tailwind configuration

### `src/assets/`
Static assets:
- `images/` - Image files
- `icons/` - Icon files

## 🔧 Path Aliases

The project uses path aliases for cleaner imports:

- `@/*` → `src/*`

Example:
```typescript
import { Button } from '@/components/ui/button';
import { Hero } from '@/components/features/Hero';
```

## 📝 Import Guidelines

1. **UI Components**: Import from `@/components/ui/`
2. **Feature Components**: Import from `@/components/features/`
3. **Layout Components**: Import from `@/components/layout/`
4. **Pages**: Import from `@/pages/`
5. **Utils**: Import from `@/utils/`
6. **Types**: Import from `@/types/`

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Key Dependencies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Builder.io** - CMS integration
- **Motion** - Animations
- **Lucide React** - Icons

