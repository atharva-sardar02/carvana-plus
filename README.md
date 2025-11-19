# Carvana Clone

> A full-stack e-commerce platform for browsing and purchasing used cars online

## Project Overview

This project is a comprehensive demonstration of full-stack development capabilities, built as an interview preparation project for a Software Engineer role at Carvana. It showcases modern React patterns, Firebase backend integration, and responsive design principles.

## Tech Stack

### Frontend
- **React 18** - UI library with latest features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **ShadCN UI** - Accessible component library

### Backend & Services
- **Firebase Authentication** - User auth (email/password + Google OAuth)
- **Cloud Firestore** - NoSQL database for data storage
- **Firebase Storage** - Image storage for vehicle photos
- **Firebase Hosting** - Static site hosting

### Testing
- **Vitest** - Unit test runner
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - DOM matchers

## Features

### Core Features
- 🏠 Homepage with vehicle categories
- 🚗 Vehicle inventory with search and filtering
- 📝 Detailed vehicle pages with image galleries
- 🔐 User authentication (email + Google OAuth)
- 🛒 Shopping cart and checkout flow
- ❤️ Favorites/wishlist functionality
- 👨‍💼 Admin panel for vehicle management (CRUD operations)
- 📱 Fully responsive design

### Coming Soon
- 3D Interactive vehicle viewer (stretch goal)
- Advanced search with autocomplete
- Vehicle comparison tool

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn
- Firebase account (free tier)

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd carvana-plus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication, Firestore, Storage, and Hosting
   - Copy your Firebase configuration

4. **Configure environment variables**
   - Create a `.env.local` file in the root directory
   - Add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with UI
npm test:ui

# Run tests with coverage
npm test:coverage
```

## Project Structure

```
carvana-plus/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # ShadCN UI components
│   │   ├── layout/     # Layout components (Header, Footer)
│   │   ├── auth/       # Authentication components
│   │   ├── vehicles/   # Vehicle-related components
│   │   ├── admin/      # Admin panel components
│   │   ├── cart/       # Shopping cart components
│   │   └── home/       # Homepage components
│   ├── pages/          # Route pages
│   ├── lib/            # Utility functions and Firebase config
│   ├── hooks/          # Custom React hooks
│   ├── context/        # React Context providers
│   ├── types/          # TypeScript type definitions
│   ├── constants/      # App constants
│   ├── data/           # Seed data
│   └── test/           # Test configuration
├── memory-bank/        # Project documentation
├── .gitignore
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Testing

This project uses Vitest and React Testing Library for testing.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test:coverage

# Run a specific test file
npm test -- src/lib/__tests__/utils.test.ts
```

### Testing Strategy
- **Unit tests** for utility functions and helpers
- **Component tests** for interactive UI elements
- **Integration tests** for complete user flows
- Target: 70-80% coverage on critical business logic

## Development Roadmap

### ✅ Phase 1: Foundation (Completed)
- [x] Project setup with Vite + React + TypeScript
- [x] Tailwind CSS + ShadCN UI configuration
- [x] Testing infrastructure
- [x] Git repository initialization

### 🚧 Phase 2: Firebase & Authentication (Next)
- [ ] Firebase project configuration
- [ ] User authentication (email + Google OAuth)
- [ ] Protected routes
- [ ] TypeScript types definition

### 📋 Phase 3: Core Features
- [ ] Homepage with vehicle categories
- [ ] Vehicle inventory with search/filter
- [ ] Vehicle detail pages
- [ ] Shopping cart functionality
- [ ] Checkout flow

### 📋 Phase 4: Admin Panel
- [ ] Admin dashboard
- [ ] Vehicle CRUD operations
- [ ] Image upload to Firebase Storage
- [ ] Role-based access control

### 📋 Phase 5: Polish & Deployment
- [ ] Responsive design refinement
- [ ] Loading states and error handling
- [ ] Performance optimization
- [ ] Firebase deployment

## Contributing

This is a personal interview project, but feedback and suggestions are welcome!

## License

ISC

## Author

Built with ❤️ as an interview preparation project

---

**Status:** 🟢 In Development | **Phase:** PR #1 Complete - Foundation & Setup

