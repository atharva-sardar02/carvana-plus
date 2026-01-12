# Carvana Plus 🚗

A modern, full-stack vehicle marketplace application built with React, TypeScript, Firebase, and Tailwind CSS. This project demonstrates enterprise-level software engineering practices for an e-commerce platform specializing in pre-owned vehicle sales.

## 🌟 Project Overview

**Carvana Plus** is a comprehensive online vehicle marketplace that enables users to browse, search, and purchase quality pre-owned vehicles. The platform includes a customer-facing storefront and a powerful admin dashboard for inventory management.

### Key Features

#### Customer Features
- 🏠 **Modern Homepage** with hero section and featured vehicles
- 🔍 **Advanced Search & Filtering** - Search by make, model, price, year, condition, and more
- 📋 **Detailed Vehicle Listings** - High-quality images, full specifications, and features
- ❤️ **Favorites System** - Save vehicles for later (synced with Firestore)
- 🛒 **Shopping Cart** - Add vehicles to cart (localStorage persistence)
- 💳 **Checkout Flow** - Multi-step checkout with order confirmation
- 📧 **Contact Forms** - Inquiry system for customer questions
- 📦 **Order History** - View past orders and status
- 🔐 **Authentication** - Email/password and Google OAuth sign-in

#### Admin Features
- 📊 **Dashboard** - Real-time statistics and quick actions
- 🚙 **Vehicle Management** - Full CRUD operations for inventory
- 📝 **Order Management** - View and update order statuses
- 💬 **Inquiry Management** - Respond to customer inquiries
- 🔒 **Role-Based Access** - Admin-only routes and features

#### Technical Features
- ⚡ **Fast Performance** - Optimized bundle size and lazy loading
- 📱 **Responsive Design** - Mobile-first, works on all devices
- 🎨 **Modern UI/UX** - ShadCN UI components with Tailwind CSS
- ✨ **Smooth Animations** - Fade-in, slide-in, and stagger effects
- 🔄 **Real-time Updates** - Firebase real-time database sync
- 🛡️ **Error Boundaries** - Graceful error handling
- 🔝 **Scroll to Top** - Auto-appearing scroll button
- 💀 **Loading Skeletons** - Professional loading states

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **ShadCN UI** - High-quality component library
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

### Backend & Services
- **Firebase Authentication** - User authentication (Email/Password, Google OAuth)
- **Cloud Firestore** - NoSQL database
- **Firebase Storage** - File storage (images)
- **Firebase Hosting** - Static site hosting
- **Firebase Security Rules** - Database and storage protection

### State Management
- **React Context API** - Global state (Auth, Cart, Favorites)
- **Custom Hooks** - Reusable logic (useAuth, useVehicles, useVehicle)

### Testing
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing
- **@testing-library/jest-dom** - DOM matchers

## 📁 Project Structure

```
carvana-plus/
├── src/
│   ├── components/
│   │   ├── admin/              # Admin panel components
│   │   ├── auth/               # Authentication components
│   │   ├── home/               # Homepage components
│   │   ├── layout/             # Layout components (Header, Footer)
│   │   ├── ui/                 # Reusable UI components (ShadCN)
│   │   ├── vehicles/           # Vehicle-related components
│   │   ├── ErrorBoundary.tsx   # Error boundary wrapper
│   │   └── ScrollToTop.tsx     # Scroll to top button
│   ├── constants/              # App constants (navigation, etc.)
│   ├── context/                # React Context providers
│   ├── data/                   # Seed data
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility libraries
│   │   ├── firebase.ts         # Firebase initialization
│   │   ├── auth.ts             # Auth helper functions
│   │   ├── firestore.ts        # Database helper functions
│   │   ├── storage.ts          # Storage helper functions
│   │   └── utils.ts            # General utilities
│   ├── pages/                  # Page components
│   │   ├── admin/              # Admin pages
│   │   ├── HomePage.tsx
│   │   ├── InventoryPage.tsx
│   │   ├── VehicleDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── FavoritesPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── OrderConfirmationPage.tsx
│   │   ├── OrdersPage.tsx
│   │   ├── SignInPage.tsx
│   │   └── SignUpPage.tsx
│   ├── types/                  # TypeScript type definitions
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── memory-bank/                # Project documentation
├── firebase.json               # Firebase configuration
├── firestore.rules             # Firestore security rules
├── storage.rules               # Storage security rules
├── .env.local.example          # Environment variable example
├── FIREBASE_SETUP.md           # Firebase setup guide
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config
├── vitest.config.ts            # Vitest config
└── tailwind.config.js          # Tailwind config
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Firebase Account** (free tier works)
- **Firebase CLI**: `npm install -g firebase-tools`
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd carvana-plus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Follow the detailed instructions in `FIREBASE_SETUP.md`
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password and Google)
   - Create a Firestore database
   - Create a Storage bucket
   - Copy your Firebase config

4. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Deploy Firebase rules**
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules,storage:rules
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

   Open http://localhost:5173 in your browser.

### Seeding Data

To seed the database with sample vehicles:

1. Create an admin user (see Firebase setup guide)
2. Use the admin panel to add vehicles, or
3. Import seed data from `src/data/seedVehicles.ts`

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## 📦 Building for Production

```bash
# Create production build with optimizations
npm run build

# Preview production build locally
npm run preview
```

### Production Build Features

- ✅ **Code Splitting** - Separate vendor chunks for better caching
- ✅ **Minification** - esbuild minification for smaller bundles
- ✅ **Tree Shaking** - Removes unused code
- ✅ **Asset Optimization** - Image caching headers
- ✅ **No Source Maps** - Smaller production bundles

**Bundle Size:**
- Total: ~947 kB (~287 kB gzipped)
- React vendor: 47 kB (17 kB gzipped)
- Firebase vendor: 365 kB (112 kB gzipped)
- UI vendor: 105 kB (34 kB gzipped)
- Main bundle: 430 kB (124 kB gzipped)

## 🌐 Deployment

### Quick Deploy to Firebase Hosting

```bash
# 1. Login to Firebase
firebase login

# 2. Select your Firebase project
firebase use --add

# 3. Deploy everything (builds automatically)
npm run deploy
```

Your app will be live at: `https://your-project-id.web.app`

### Deployment Commands

```bash
# Full deployment (hosting + rules)
npm run deploy

# Hosting only
npm run deploy:hosting

# Security rules only
npm run deploy:rules
```

### Detailed Deployment Guide

For comprehensive deployment instructions, security rules setup, and troubleshooting:
- **See:** `DEPLOYMENT.md`
- **Environment Variables:** `ENV_VARIABLES.md`
- **Firebase Setup:** `FIREBASE_SETUP.md`

## 🔐 Authentication & Authorization

### User Roles

- **Customer** - Default role for all registered users
  - Can browse vehicles, add to cart/favorites, place orders
  
- **Admin** - Special role for administrators
  - All customer permissions
  - Access to admin dashboard
  - Can manage vehicles, orders, and inquiries

### Setting Admin Role

To make a user an admin, manually update their Firestore document:

```javascript
// In Firestore Console
users/{userId} → Update document → Add field:
{
  "role": "admin"
}
```

## 📚 Key Learnings & Best Practices

This project demonstrates:

- ✅ **Clean Architecture** - Separation of concerns (components, hooks, context, utils)
- ✅ **Type Safety** - Comprehensive TypeScript types and interfaces
- ✅ **Reusable Components** - DRY principle with shared UI components
- ✅ **Custom Hooks** - Encapsulated logic for data fetching and state
- ✅ **Context API** - Efficient global state management
- ✅ **Form Validation** - Zod schemas with React Hook Form
- ✅ **Error Handling** - Error boundaries and try-catch blocks
- ✅ **Loading States** - Skeleton loaders for better UX
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Accessibility** - Semantic HTML and ARIA labels
- ✅ **Security** - Firebase security rules and role-based access
- ✅ **Testing** - Unit tests for critical functions
- ✅ **Performance** - Code splitting and lazy loading
- ✅ **Documentation** - Comprehensive README and code comments

## 🐛 Known Issues & Limitations

- Image uploads are via URL input (no file upload implemented)
- Payment processing is mocked (not integrated with real payment gateway)
- No email notifications for orders/inquiries
- Revenue tracking is a placeholder (requires payment integration)
- No vehicle comparison feature
- No vehicle history reports (Carfax/AutoCheck integration)

## 🛣️ Future Enhancements

- [ ] Real payment gateway integration (Stripe/PayPal)
- [ ] Email notifications (SendGrid/Firebase Cloud Functions)
- [ ] Vehicle comparison tool
- [ ] Advanced search filters (color, features, etc.)
- [ ] User reviews and ratings
- [ ] Vehicle history reports integration
- [ ] 3D vehicle viewer (Three.js)
- [ ] Virtual test drive scheduling
- [ ] Trade-in value calculator
- [ ] Financing calculator
- [ ] Live chat support

## 📄 License

This project was created as a demonstration for interview purposes.

## 👤 Author

Created as a technical demonstration of full-stack development capabilities.

## 🙏 Acknowledgments

- **ShadCN UI** for the beautiful component library
- **Firebase** for the backend infrastructure
- **Tailwind CSS** for the styling system
- **Vite** for the blazing-fast build tool
- **React** team for the excellent framework

---

**Built with ❤️ for demonstrating enterprise-level full-stack development skills**
