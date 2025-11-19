# Tech Context: Carvana Clone

## Technology Stack

### Frontend Core
- **React 18.3+** - UI library with concurrent features
- **TypeScript 5.0+** - Type safety and developer experience
- **Vite 5.0+** - Build tool and development server
- **React Router v6** - Client-side routing

### Styling & UI
- **Tailwind CSS 3.4+** - Utility-first CSS framework
- **ShadCN UI** - Accessible component library (copy-paste model)
- **Lucide React** - Icon library
- **clsx / tailwind-merge** - Conditional className management

### State Management
- **React Context API** - Global state management
- **React Hooks** - Local component state
  - useState, useEffect, useContext, custom hooks

### Forms & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Integration layer

### Backend & Database
- **Firebase 10.0+**
  - **Firebase Authentication** - Email/password + Google OAuth
  - **Cloud Firestore** - NoSQL database
  - **Firebase Storage** - File storage for images
  - **Firebase Hosting** - Static site hosting

### Additional Libraries
- **Swiper** - Image carousel/gallery
- **date-fns** - Date formatting utilities
- **react-hot-toast** - Toast notifications

### Testing
- **Vitest** - Unit test runner (Vite-native)
- **@testing-library/react** - React component testing
- **@testing-library/jest-dom** - DOM matchers
- **@testing-library/user-event** - User interaction simulation
- **jsdom** - DOM implementation for tests

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting (recommended)
- **TypeScript Compiler** - Type checking
- **Firebase CLI** - Deployment and emulation

## Development Environment Setup

### Prerequisites
```bash
# Required
Node.js 18+ (LTS recommended)
npm or yarn package manager
Git
Firebase account (free tier)

# Recommended
VS Code or similar IDE
React Developer Tools browser extension
Firebase Emulator Suite (for local development)
```

### Initial Setup Steps
```bash
# 1. Create Vite React TypeScript project
npm create vite@latest carvana-clone -- --template react-ts

# 2. Install dependencies
cd carvana-clone
npm install

# 3. Install core libraries
npm install react-router-dom firebase
npm install -D tailwindcss postcss autoprefixer
npm install class-variance-authority clsx tailwind-merge lucide-react

# 4. Initialize Tailwind
npx tailwindcss init -p

# 5. Initialize ShadCN UI
npx shadcn-ui@latest init

# 6. Install additional ShadCN components
npx shadcn-ui@latest add button card input form dialog toast

# 7. Install testing libraries
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

# 8. Install additional utilities
npm install react-hook-form zod @hookform/resolvers
npm install swiper date-fns react-hot-toast

# 9. Initialize Firebase
npm install -g firebase-tools
firebase login
firebase init
```

### Project Structure
```
carvana-clone/
├── public/                      # Static assets
│   ├── vite.svg
│   └── car-placeholder.jpg
├── src/
│   ├── components/
│   │   ├── ui/                 # ShadCN components
│   │   ├── layout/             # Header, Footer, MainLayout
│   │   ├── auth/               # Auth forms, route guards
│   │   ├── vehicles/           # Vehicle cards, filters, gallery
│   │   ├── admin/              # Admin components
│   │   ├── cart/               # Cart, checkout components
│   │   └── home/               # Homepage sections
│   ├── pages/                  # Route pages
│   │   ├── HomePage.tsx
│   │   ├── InventoryPage.tsx
│   │   ├── VehicleDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── SignInPage.tsx
│   │   └── admin/
│   ├── lib/                    # Utilities and Firebase
│   │   ├── firebase.ts
│   │   ├── firestore.ts
│   │   ├── storage.ts
│   │   ├── auth.ts
│   │   └── utils.ts
│   ├── hooks/                  # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useVehicles.ts
│   │   ├── useCart.ts
│   │   └── useFavorites.ts
│   ├── context/                # React Context providers
│   │   ├── AuthContext.tsx
│   │   ├── CartContext.tsx
│   │   └── FavoritesContext.tsx
│   ├── types/                  # TypeScript definitions
│   │   ├── vehicle.ts
│   │   ├── user.ts
│   │   ├── order.ts
│   │   └── index.ts
│   ├── constants/              # App constants
│   │   ├── vehicleTypes.ts
│   │   └── filterOptions.ts
│   ├── data/                   # Seed data
│   │   └── seedVehicles.ts
│   ├── test/                   # Test configuration
│   │   ├── setup.ts
│   │   └── test-utils.tsx
│   ├── App.tsx                 # Root component
│   ├── main.tsx                # Entry point
│   ├── index.css               # Global styles
│   └── vite-env.d.ts           # Vite types
├── .env.local                  # Environment variables (gitignored)
├── .gitignore
├── components.json             # ShadCN configuration
├── firebase.json               # Firebase hosting config
├── .firebaserc                 # Firebase project
├── firestore.rules             # Firestore security rules
├── storage.rules               # Storage security rules
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

## Configuration Files

### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### vitest.config.ts
```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // ... ShadCN color system
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### firebase.json
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "storage": {
    "rules": "storage.rules"
  }
}
```

### .env.local (template)
```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Technical Constraints

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Last 2 versions
- No IE11 support required

### Performance Targets
- Initial load: < 3 seconds
- Time to Interactive: < 5 seconds
- First Contentful Paint: < 1.5 seconds
- Lighthouse score: 90+

### Firebase Free Tier Limits
- **Firestore:** 50K reads/day, 20K writes/day
- **Storage:** 5GB total, 1GB downloads/day
- **Authentication:** Unlimited
- **Hosting:** 10GB storage, 360MB/day bandwidth

**Mitigation Strategies:**
- Implement pagination (limit queries)
- Cache data client-side
- Optimize image sizes
- Use Firebase emulators for development

### Security Requirements
- All routes requiring authentication must check auth state
- Admin routes must verify admin role
- Firestore security rules must enforce data access
- No sensitive data in client code
- Environment variables for Firebase config

## Development Workflow

### Local Development
```bash
# Start dev server
npm run dev

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Build production bundle
npm run build

# Preview production build
npm run preview

# Start Firebase emulators (optional)
firebase emulators:start
```

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes, commit
git add .
git commit -m "feat: description"

# Push to remote
git push origin feature/your-feature

# Create PR, review, merge to main
```

### Deployment
```bash
# Build production
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting

# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage

# Deploy everything
firebase deploy
```

## Common Issues & Solutions

### Issue: ShadCN components not found
**Solution:** Ensure `components.json` is configured and components are installed via `npx shadcn-ui@latest add [component]`

### Issue: Firebase env variables not loading
**Solution:** Ensure `.env.local` exists and variables start with `VITE_`. Restart dev server after changes.

### Issue: Firestore security rules denying access
**Solution:** Check rules in `firestore.rules`. Test with Firebase emulators or console.

### Issue: TypeScript errors on Firebase imports
**Solution:** Update Firebase SDK to latest version. Check `tsconfig.json` paths.

### Issue: Tests failing with Firebase mocks
**Solution:** Use `vi.mock()` to mock Firebase modules. See test setup in `src/test/setup.ts`.

## Key Dependencies & Versions

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.20.0",
    "firebase": "^10.7.0",
    "tailwind-merge": "^2.2.0",
    "clsx": "^2.0.0",
    "class-variance-authority": "^0.7.0",
    "lucide-react": "^0.300.0",
    "react-hook-form": "^7.49.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "swiper": "^11.0.0",
    "date-fns": "^3.0.0",
    "react-hot-toast": "^2.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "typescript": "^5.3.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "vitest": "^1.0.0",
    "@testing-library/react": "^14.1.0",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/user-event": "^14.5.0",
    "jsdom": "^23.0.0"
  }
}
```

## Resources & Documentation

### Official Docs
- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [ShadCN UI](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)
- [Vitest](https://vitest.dev/)

### Useful Links
- [Firebase Console](https://console.firebase.google.com/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind Components](https://tailwindui.com/)

