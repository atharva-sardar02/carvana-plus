# Carvana Clone - Development Task List

## Project File Structure

```
carvana-clone/
├── public/
│   ├── vite.svg
│   └── car-placeholder.jpg
├── src/
│   ├── components/
│   │   ├── ui/                      # ShadCN UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── form.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── select.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── badge.tsx
│   │   │   └── skeleton.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   └── __tests__/
│   │   │       ├── Header.test.tsx
│   │   │       └── Footer.test.tsx
│   │   ├── auth/
│   │   │   ├── SignInForm.tsx
│   │   │   ├── SignUpForm.tsx
│   │   │   ├── GoogleAuthButton.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── __tests__/
│   │   │       ├── SignInForm.test.tsx
│   │   │       ├── ProtectedRoute.test.tsx
│   │   │       └── AdminRoute.test.tsx
│   │   ├── vehicles/
│   │   │   ├── VehicleCard.tsx
│   │   │   ├── VehicleGrid.tsx
│   │   │   ├── VehicleFilter.tsx
│   │   │   ├── VehicleSearch.tsx
│   │   │   ├── VehicleGallery.tsx
│   │   │   ├── VehicleDetails.tsx
│   │   │   └── __tests__/
│   │   │       ├── VehicleCard.test.tsx
│   │   │       └── VehicleFilter.test.tsx
│   │   ├── admin/
│   │   │   ├── AdminLayout.tsx
│   │   │   ├── VehicleForm.tsx
│   │   │   ├── VehicleTable.tsx
│   │   │   ├── ImageUpload.tsx
│   │   │   ├── DashboardStats.tsx
│   │   │   └── __tests__/
│   │   │       └── VehicleForm.test.tsx
│   │   ├── cart/
│   │   │   ├── CartItem.tsx
│   │   │   ├── CartSummary.tsx
│   │   │   ├── CheckoutForm.tsx
│   │   │   └── __tests__/
│   │   │       ├── CartSummary.test.tsx
│   │   │       └── CheckoutForm.test.tsx
│   │   └── home/
│   │       ├── HeroSection.tsx
│   │       ├── VehicleStylesGrid.tsx
│   │       ├── FeaturedSection.tsx
│   │       └── PopularModels.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── InventoryPage.tsx
│   │   ├── VehicleDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── FavoritesPage.tsx
│   │   ├── SignInPage.tsx
│   │   ├── SignUpPage.tsx
│   │   ├── __tests__/
│   │   │   └── CheckoutPage.test.tsx
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── ManageVehicles.tsx
│   │       └── AddVehicle.tsx
│   ├── lib/
│   │   ├── firebase.ts              # Firebase config
│   │   ├── firestore.ts             # Firestore helpers
│   │   ├── storage.ts               # Storage helpers
│   │   ├── auth.ts                  # Auth helpers
│   │   ├── utils.ts                 # Utility functions (cn, etc.)
│   │   └── __tests__/
│   │       ├── utils.test.ts
│   │       ├── firestore.test.ts
│   │       ├── storage.test.ts
│   │       ├── auth.test.ts
│   │       └── firestore-crud.test.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useVehicles.ts
│   │   ├── useCart.ts
│   │   ├── useFavorites.ts
│   │   └── __tests__/
│   │       └── useVehicles.test.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── CartContext.tsx
│   │   ├── FavoritesContext.tsx
│   │   └── __tests__/
│   │       ├── AuthContext.test.tsx
│   │       ├── CartContext.test.tsx
│   │       └── FavoritesContext.test.tsx
│   ├── types/
│   │   ├── vehicle.ts
│   │   ├── user.ts
│   │   ├── order.ts
│   │   └── index.ts
│   ├── constants/
│   │   ├── vehicleTypes.ts
│   │   └── filterOptions.ts
│   ├── data/
│   │   └── seedVehicles.ts          # Initial data for Firestore
│   ├── test/
│   │   └── setup.ts                 # Test configuration
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── .env.local                        # Firebase config (gitignored)
├── .gitignore
├── components.json                   # ShadCN config
├── firebase.json                     # Firebase hosting config
├── .firebaserc
├── firestore.rules                   # Firestore security rules
├── storage.rules                     # Storage security rules
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── vitest.config.ts                  # Vitest test configuration
└── README.md
```

---

## PR Breakdown & Task Checklist

### ✅ PR #1: Project Setup & Configuration
**Branch:** `feature/project-setup`  
**Description:** Initialize project with Vite, React, TypeScript, Tailwind, and ShadCN UI

#### Subtasks:
- [ ] **1.1 Initialize Vite React TypeScript Project**
  - Files: Create project structure
  - Command: `npm create vite@latest carvana-clone -- --template react-ts`
  - Files created: `package.json`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`, `src/App.tsx`

- [ ] **1.1.5 Set Up Testing Infrastructure**
  - Command: `npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`
  - Files to create:
    - `vitest.config.ts` (Vitest configuration)
    - `src/test/setup.ts` (Test setup file with testing-library config)
    - `src/test/test-utils.tsx` (Custom render with providers)
  - Files to edit:
    - `package.json` (add test scripts: `"test": "vitest"`, `"test:ui": "vitest --ui"`)
  - Create base test structure

- [ ] **1.2 Install Dependencies**
  - Files: `package.json`
  - Install: React Router, Tailwind CSS, Firebase SDK
  ```bash
  npm install react-router-dom firebase
  npm install -D tailwindcss postcss autoprefixer
  npm install class-variance-authority clsx tailwind-merge
  npm install lucide-react
  ```

- [ ] **1.3 Configure Tailwind CSS**
  - Files to create/edit:
    - `tailwind.config.js` (create with content paths)
    - `postcss.config.js` (create)
    - `src/index.css` (add Tailwind directives)

- [ ] **1.4 Initialize ShadCN UI**
  - Command: `npx shadcn-ui@latest init`
  - Files created: `components.json`, `src/lib/utils.ts`
  - Configure: TypeScript, style (default), base color (slate)

- [ ] **1.5 Install Initial ShadCN Components**
  - Command: `npx shadcn-ui@latest add button card input form`
  - Files created in: `src/components/ui/`

- [ ] **1.6 Set Up Folder Structure**
  - Files to create:
    - `src/components/` (folders: ui, layout, auth, vehicles, admin, cart, home)
    - `src/pages/`
    - `src/lib/`
    - `src/hooks/`
    - `src/context/`
    - `src/types/`
    - `src/constants/`
    - `src/data/`

- [ ] **1.7 Install Testing Libraries**
  - Files: `package.json`
  - Command: 
  ```bash
  npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
  ```
  - Files to create:
    - `vitest.config.ts` (Vitest configuration)
    - `src/test/setup.ts` (test setup file)

- [ ] **1.8 Configure Git & GitHub**
  - Files: `.gitignore` (ensure .env.local is included)
  - Initialize git: `git init`
  - Create GitHub repo
  - First commit: "Initial project setup with Vite, React, TypeScript, Tailwind, ShadCN"

- [ ] **1.9 Create Test for Utility Functions**
  - Files to create:
    - `src/lib/__tests__/utils.test.ts`
  - Test: `cn()` function (class name merging)
  - **Verification:** Run `npm test` - should pass

---

### ✅ PR #2: Firebase Configuration & Types
**Branch:** `feature/firebase-setup`  
**Description:** Set up Firebase project, configuration, and TypeScript types

#### Subtasks:
- [ ] **2.1 Create Firebase Project**
  - Go to Firebase Console
  - Create new project: "carvana-clone"
  - Enable Authentication, Firestore, Storage, Hosting

- [ ] **2.2 Configure Firebase in Code**
  - Files to create:
    - `src/lib/firebase.ts` (Firebase config and initialization)
    - `.env.local` (Firebase credentials - DO NOT COMMIT)
  - Add Firebase config variables (API key, project ID, etc.)

- [ ] **2.3 Set Up Firebase Services**
  - Files to create:
    - `src/lib/auth.ts` (Auth helper functions)
    - `src/lib/firestore.ts` (Firestore CRUD operations)
    - `src/lib/storage.ts` (Storage upload/download functions)

- [ ] **2.4 Define TypeScript Types**
  - Files to create:
    - `src/types/vehicle.ts`
      ```typescript
      export interface Vehicle {
        id: string;
        make: string;
        model: string;
        year: number;
        price: number;
        mileage: number;
        // ... more fields
      }
      ```
    - `src/types/user.ts`
    - `src/types/order.ts`
    - `src/types/index.ts` (export all types)

- [ ] **2.5 Create Firestore Security Rules**
  - Files to create:
    - `firestore.rules` (authentication checks, admin role checks)
    - `storage.rules` (image upload permissions)

- [ ] **2.6 Initialize Firebase Hosting**
  - Command: `firebase init hosting`
  - Files created: `firebase.json`, `.firebaserc`
  - Configure: Public directory (`dist`), SPA rewrites

- [ ] **2.7 Create Seed Data**
  - Files to create:
    - `src/data/seedVehicles.ts` (sample vehicle data for Firestore)
  - Create script to upload to Firestore

- [ ] **2.8 Write Unit Tests for Utility Functions**
  - Files to create:
    - `src/lib/__tests__/utils.test.ts`
      - Test `cn()` utility function (className merging)
      - Test any other utility functions
  - Run: `npm test` to verify tests pass

- [ ] **2.8 Unit Tests for Helper Functions**
  - Files to create:
    - `src/lib/__tests__/firestore.test.ts` (mock Firestore CRUD functions)
    - `src/lib/__tests__/storage.test.ts` (mock storage operations)
  - Test: CRUD operation logic, data transformations
  - Mock Firebase services with `vi.mock()`
  - **Verification:** Ensure helper functions handle data correctly

---

### ✅ PR #3: Authentication System
**Branch:** `feature/authentication`  
**Description:** Implement user authentication with Firebase Auth

#### Subtasks:
- [ ] **3.1 Create Auth Context**
  - Files to create:
    - `src/context/AuthContext.tsx` (user state, login/logout functions)
    - `src/hooks/useAuth.ts` (custom hook to use auth context)

- [ ] **3.2 Install Additional ShadCN Components**
  - Command: `npx shadcn-ui@latest add dialog label toast`
  - Files created in: `src/components/ui/`

- [ ] **3.3 Build Sign In Form**
  - Files to create:
    - `src/components/auth/SignInForm.tsx` (email/password form)
    - `src/pages/SignInPage.tsx`
  - Use: ShadCN Form, Input, Button, Toast for errors

- [ ] **3.4 Build Sign Up Form**
  - Files to create:
    - `src/components/auth/SignUpForm.tsx`
    - `src/pages/SignUpPage.tsx`

- [ ] **3.5 Implement Google OAuth**
  - Files to create:
    - `src/components/auth/GoogleAuthButton.tsx`
  - Enable Google provider in Firebase Console

- [ ] **3.6 Create Protected Route Component**
  - Files to create:
    - `src/components/auth/ProtectedRoute.tsx` (redirects if not authenticated)

- [ ] **3.7 Add Password Reset**
  - Files to edit:
    - `src/components/auth/SignInForm.tsx` (add "Forgot Password?" link)
  - Files to create:
    - Password reset dialog/modal

- [ ] **3.8 Update App with Auth Routes**
  - Files to edit:
    - `src/App.tsx` (add React Router, auth routes)
    - `src/main.tsx` (wrap with AuthProvider)

- [ ] **3.9 Write Authentication Tests**
  - Files to create:
    - `src/lib/__tests__/auth.test.ts`
      - Mock Firebase Auth functions
      - Test: `signUp()` function
      - Test: `signIn()` function
      - Test: `signOut()` function
      - Test: `resetPassword()` function
      - Use Vitest mocking for Firebase
    - `src/components/auth/__tests__/SignInForm.test.tsx`
      - Test: Form renders correctly
      - Test: Email validation
      - Test: Password validation
      - Test: Form submission calls auth function
      - Test: Error handling displays toast
    - `src/components/auth/__tests__/ProtectedRoute.test.tsx`
      - Test: Redirects to sign-in when not authenticated
      - Test: Renders children when authenticated
      - Mock auth context
  - Run tests: `npm test` to verify all pass
  - Verification: All auth functions work as expected

- [ ] **3.9 Unit Tests for Auth Context**
  - Files to create:
    - `src/context/__tests__/AuthContext.test.tsx`
  - Tests:
    - Login function updates user state correctly
    - Logout function clears user state
    - Auth context provides correct values
  - Mock Firebase Auth with `vi.mock('firebase/auth')`
  - **Verification:** Auth state management works correctly

- [ ] **3.10 Integration Test for Auth Flow**
  - Files to create:
    - `src/components/auth/__tests__/SignInForm.test.tsx`
    - `src/components/auth/__tests__/ProtectedRoute.test.tsx`
  - Tests:
    - Sign in form validates input
    - Sign in form calls auth function on submit
    - Protected route redirects unauthenticated users
    - Protected route renders children for authenticated users
  - **Verification:** Complete authentication flow works end-to-end

---

### ✅ PR #4: Layout & Navigation
**Branch:** `feature/layout-navigation`  
**Description:** Create main layout, header, footer, and navigation structure

#### Subtasks:
- [ ] **4.1 Install Additional ShadCN Components**
  - Command: `npx shadcn-ui@latest add dropdown-menu avatar badge`
  - Files created in: `src/components/ui/`

- [ ] **4.2 Create Header Component**
  - Files to create:
    - `src/components/layout/Header.tsx`
  - Features: Logo, nav links, search icon, favorites, user menu (if logged in)
  - Show sign in button if not authenticated
  - Show user avatar + dropdown if authenticated

- [ ] **4.3 Create Footer Component**
  - Files to create:
    - `src/components/layout/Footer.tsx`
  - Sections: Company, Support, Social links

- [ ] **4.4 Create Main Layout Wrapper**
  - Files to create:
    - `src/components/layout/MainLayout.tsx`
  - Structure: Header + {children} + Footer

- [ ] **4.5 Add Navigation Constants**
  - Files to create:
    - `src/constants/navigation.ts` (nav links array)

- [ ] **4.6 Make Header Responsive**
  - Files to edit:
    - `src/components/layout/Header.tsx`
  - Add mobile menu (hamburger icon)
  - Install: `npx shadcn-ui@latest add sheet` (for mobile drawer)

- [ ] **4.7 Update Routes with Layout**
  - Files to edit:
    - `src/App.tsx` (wrap routes with MainLayout)

- [ ] **4.8 Write Layout Component Tests**
  - Files to create:
    - `src/components/layout/__tests__/Header.test.tsx`
      - Test: Header renders logo and navigation links
      - Test: Shows sign-in button when not authenticated
      - Test: Shows user menu when authenticated
      - Test: Mobile menu toggles correctly
      - Test: Cart badge shows correct count
      - Mock auth context and cart context
    - `src/components/layout/__tests__/Footer.test.tsx`
      - Test: Footer renders all sections
      - Test: All links are present and have correct hrefs
      - Test: Social media icons render
  - Run tests: `npm test`
  - Verification: Layout components render correctly in different auth states

- [ ] **4.8 Unit Tests for Layout Components**
  - Files to create:
    - `src/components/layout/__tests__/Header.test.tsx`
    - `src/components/layout/__tests__/Footer.test.tsx`
  - Tests:
    - Header renders logo and navigation links
    - Header shows sign in button when not authenticated
    - Header shows user menu when authenticated
    - Mobile menu toggles correctly
    - Footer renders all sections
  - **Verification:** Layout components render correctly with different auth states

---

### ✅ PR #5: Homepage
**Branch:** `feature/homepage`  
**Description:** Build homepage with hero section, vehicle styles grid, and featured sections

#### Subtasks:
- [ ] **5.1 Create Hero Section Component**
  - Files to create:
    - `src/components/home/HeroSection.tsx`
  - Features: Background image, tagline, search bar CTA
  - Use: ShadCN Input, Button

- [ ] **5.2 Create Vehicle Styles Grid**
  - Files to create:
    - `src/components/home/VehicleStylesGrid.tsx`
    - `src/constants/vehicleTypes.ts` (SUV, Sedan, Truck, etc.)
  - Features: Clickable cards for each vehicle type
  - Use: ShadCN Card component

- [ ] **5.3 Create Featured Sections**
  - Files to create:
    - `src/components/home/FeaturedSection.tsx`
  - Sections: Finance with Carvana, Sell/Trade, Value Tracker, Insurance

- [ ] **5.4 Create Popular Models Section**
  - Files to create:
    - `src/components/home/PopularModels.tsx`
  - Features: Horizontal scroll of popular vehicles

- [ ] **5.5 Assemble HomePage**
  - Files to create:
    - `src/pages/HomePage.tsx`
  - Combine all home components

- [ ] **5.6 Add Homepage Route**
  - Files to edit:
    - `src/App.tsx` (add route for `/`)

- [ ] **5.7 Make Homepage Responsive**
  - Files to edit: All home components
  - Test on mobile, tablet, desktop

---

### ✅ PR #6: Vehicle Inventory & Search
**Branch:** `feature/vehicle-inventory`  
**Description:** Build vehicle inventory page with search, filters, and grid view

#### Subtasks:
- [ ] **6.1 Create Vehicle Hook**
  - Files to create:
    - `src/hooks/useVehicles.ts` (fetch vehicles from Firestore)

- [ ] **6.2 Install Additional ShadCN Components**
  - Command: `npx shadcn-ui@latest add select slider checkbox`
  - Files created in: `src/components/ui/`

- [ ] **6.3 Create Vehicle Card Component**
  - Files to create:
    - `src/components/vehicles/VehicleCard.tsx`
  - Features: Image, make/model, year, price, mileage, favorite button
  - Use: ShadCN Card, Badge

- [ ] **6.4 Create Vehicle Grid Component**
  - Files to create:
    - `src/components/vehicles/VehicleGrid.tsx`
  - Features: Responsive grid (3-4 cols desktop, 2 tablet, 1 mobile)
  - Use: Loading skeletons while fetching

- [ ] **6.5 Create Search Bar**
  - Files to create:
    - `src/components/vehicles/VehicleSearch.tsx`
  - Features: Search by make, model, or keyword

- [ ] **6.6 Create Filter Component**
  - Files to create:
    - `src/components/vehicles/VehicleFilter.tsx`
    - `src/constants/filterOptions.ts`
  - Features: Filter by price range, year, mileage, type
  - Use: ShadCN Select, Slider

- [ ] **6.7 Implement Client-Side Filtering**
  - Files to edit:
    - `src/hooks/useVehicles.ts` (add filter logic)

- [ ] **6.8 Create Inventory Page**
  - Files to create:
    - `src/pages/InventoryPage.tsx`
  - Combine: Search, Filters, Grid

- [ ] **6.9 Add Inventory Route**
  - Files to edit:
    - `src/App.tsx` (add route for `/inventory`)

- [ ] **6.10 Add Loading & Empty States**
  - Files to edit:
    - `src/pages/InventoryPage.tsx`
  - Use: ShadCN Skeleton for loading

- [ ] **6.11 Write Vehicle Component Tests**
  - Files to create:
    - `src/components/vehicles/__tests__/VehicleCard.test.tsx`
      - Test: Card renders vehicle data correctly
      - Test: Price formatted properly
      - Test: Favorite button toggles
      - Test: Click navigates to detail page
      - Test: Image has correct alt text
      - Mock vehicle data
    - `src/components/vehicles/__tests__/VehicleFilter.test.tsx`
      - Test: Filter options render correctly
      - Test: Price range slider works
      - Test: Filter changes trigger callback
      - Test: Clear filters button resets all filters
      - Test: Multiple filters can be applied
    - `src/hooks/__tests__/useVehicles.test.ts`
      - Test: Hook returns vehicles from Firestore (mocked)
      - Test: Filtering logic works correctly
      - Test: Search functionality filters vehicles
      - Test: Empty results handled gracefully
      - Mock Firestore calls
  - Run tests: `npm test`
  - Verification: Vehicle display and filtering work correctly

- [ ] **6.11 Unit Tests for Vehicle Hook & Filtering**
  - Files to create:
    - `src/hooks/__tests__/useVehicles.test.ts`
  - Tests:
    - Hook fetches vehicles correctly
    - Search filters vehicles by make/model
    - Price filter works correctly
    - Year filter works correctly
    - Multiple filters work together
    - Empty search returns all vehicles
  - Mock Firestore data
  - **Verification:** Filtering logic works accurately

- [ ] **6.12 Component Tests for Vehicle Components**
  - Files to create:
    - `src/components/vehicles/__tests__/VehicleCard.test.tsx`
    - `src/components/vehicles/__tests__/VehicleFilter.test.tsx`
  - Tests:
    - Vehicle card displays all vehicle info
    - Favorite button toggles state
    - Filter component updates filter values
    - Search input updates search query
  - **Verification:** Vehicle components function correctly

---

### ✅ PR #7: Vehicle Detail Page
**Branch:** `feature/vehicle-detail`  
**Description:** Create detailed vehicle page with gallery, specs, and CTAs

#### Subtasks:
- [ ] **7.1 Install Image Gallery Library**
  - Command: `npm install swiper`
  - For image carousel

- [ ] **7.2 Create Vehicle Gallery Component**
  - Files to create:
    - `src/components/vehicles/VehicleGallery.tsx`
  - Features: Main image + thumbnails, swipeable

- [ ] **7.3 Create Vehicle Details Component**
  - Files to create:
    - `src/components/vehicles/VehicleDetails.tsx`
  - Features: Specs grid (mileage, color, transmission, etc.)
  - Use: ShadCN Tabs for different sections

- [ ] **7.4 Install Additional ShadCN Components**
  - Command: `npx shadcn-ui@latest add tabs separator`
  - Files created in: `src/components/ui/`

- [ ] **7.5 Create Inquiry Form**
  - Files to create:
    - `src/components/vehicles/InquiryForm.tsx`
  - Features: Contact form (name, email, message)
  - Use: ShadCN Form, save to Firestore

- [ ] **7.6 Create Vehicle Detail Page**
  - Files to create:
    - `src/pages/VehicleDetailPage.tsx`
  - Features: Gallery, details, price, CTAs (Add to Cart, Favorite, Inquire)

- [ ] **7.7 Add Dynamic Route**
  - Files to edit:
    - `src/App.tsx` (add route for `/vehicles/:id`)

- [ ] **7.8 Add Breadcrumb Navigation**
  - Files to edit:
    - `src/pages/VehicleDetailPage.tsx`
  - Show: Home > Inventory > {Vehicle}

---

### ✅ PR #8: Shopping Cart & Favorites
**Branch:** `feature/cart-favorites`  
**Description:** Implement shopping cart and favorites functionality

#### Subtasks:
- [ ] **8.1 Create Cart Context**
  - Files to create:
    - `src/context/CartContext.tsx`
    - `src/hooks/useCart.ts`
  - Features: Add to cart, remove, get cart item

- [ ] **8.2 Create Favorites Context**
  - Files to create:
    - `src/context/FavoritesContext.tsx`
    - `src/hooks/useFavorites.ts`
  - Features: Add/remove favorites, sync with Firestore

- [ ] **8.3 Create Cart Item Component**
  - Files to create:
    - `src/components/cart/CartItem.tsx`
  - Features: Vehicle info, price, remove button

- [ ] **8.4 Create Cart Summary Component**
  - Files to create:
    - `src/components/cart/CartSummary.tsx`
  - Features: Total price, proceed to checkout button

- [ ] **8.5 Create Cart Page**
  - Files to create:
    - `src/pages/CartPage.tsx`
  - Show: Cart items, summary, empty state

- [ ] **8.6 Create Favorites Page**
  - Files to create:
    - `src/pages/FavoritesPage.tsx`
  - Show: Grid of favorited vehicles

- [ ] **8.7 Add Cart & Favorites Routes**
  - Files to edit:
    - `src/App.tsx` (add routes for `/cart` and `/favorites`)

- [ ] **8.8 Update Header with Cart Count**
  - Files to edit:
    - `src/components/layout/Header.tsx`
  - Show badge with cart count

- [ ] **8.9 Add Favorite Button to Vehicle Card**
  - Files to edit:
    - `src/components/vehicles/VehicleCard.tsx`
  - Toggle favorite on click

- [ ] **8.10 Write Cart & Favorites Tests**
  - Files to create:
    - `src/hooks/__tests__/useCart.test.ts`
      - Test: Add item to cart
      - Test: Remove item from cart
      - Test: Get cart total
      - Test: Clear cart
      - Test: Cart persists to localStorage (if implemented)
    - `src/hooks/__tests__/useFavorites.test.ts`
      - Test: Add vehicle to favorites
      - Test: Remove vehicle from favorites
      - Test: Check if vehicle is favorited
      - Test: Favorites sync with Firestore (mocked)
    - `src/components/cart/__tests__/CartSummary.test.tsx`
      - Test: Summary displays correct total
      - Test: Displays correct item count
      - Test: "Proceed to Checkout" button enabled when cart has items
      - Test: Shows empty state when cart is empty
      - Mock cart context
  - Run tests: `npm test`
  - Verification: Cart and favorites functionality works correctly

- [ ] **8.10 Unit Tests for Cart & Favorites Context**
  - Files to create:
    - `src/context/__tests__/CartContext.test.tsx`
    - `src/context/__tests__/FavoritesContext.test.tsx`
  - Tests for Cart:
    - Add item to cart updates state
    - Remove item from cart updates state
    - Cart count is accurate
    - Cannot add duplicate items
  - Tests for Favorites:
    - Add to favorites updates state and Firestore
    - Remove from favorites updates state and Firestore
    - Toggle favorite works correctly
  - Mock Firestore operations
  - **Verification:** Cart and favorites state management is reliable

- [ ] **8.11 Integration Test for Cart Flow**
  - Files to create:
    - `src/components/cart/__tests__/CartSummary.test.tsx`
  - Tests:
    - Cart summary calculates total correctly
    - Checkout button navigates to checkout
    - Empty cart shows empty state
  - **Verification:** Cart functionality works end-to-end

---

### ✅ PR #9: Checkout Flow
**Branch:** `feature/checkout`  
**Description:** Build checkout process with contact form and mock payment

#### Subtasks:
- [ ] **9.1 Install Form Libraries**
  - Command: `npm install react-hook-form zod @hookform/resolvers`
  - Already installed with ShadCN, verify

- [ ] **9.2 Create Checkout Form Component**
  - Files to create:
    - `src/components/cart/CheckoutForm.tsx`
  - Fields: Name, email, phone, address
  - Use: React Hook Form + Zod validation + ShadCN Form

- [ ] **9.3 Create Mock Payment Component**
  - Files to create:
    - `src/components/cart/PaymentForm.tsx`
  - Mock credit card input (not real processing)
  - Use: ShadCN Input with card formatting

- [ ] **9.4 Create Order Confirmation Component**
  - Files to create:
    - `src/components/cart/OrderConfirmation.tsx`
  - Show: Order details, success message

- [ ] **9.5 Create Checkout Page**
  - Files to create:
    - `src/pages/CheckoutPage.tsx`
  - Steps: Contact info → Payment → Confirmation
  - Use: ShadCN Tabs or multi-step form

- [ ] **9.6 Add Checkout Route**
  - Files to edit:
    - `src/App.tsx` (add route for `/checkout`)
    - Wrap with ProtectedRoute

- [ ] **9.7 Save Orders to Firestore**
  - Files to edit:
    - `src/pages/CheckoutPage.tsx`
  - On submit, create order document in Firestore

- [ ] **9.8 Clear Cart After Order**
  - Files to edit:
    - `src/context/CartContext.tsx`
  - Add clearCart function

- [ ] **9.9 Write Checkout Form Tests**
  - Files to create:
    - `src/components/cart/__tests__/CheckoutForm.test.tsx`
      - Test: Form renders all required fields
      - Test: Email validation (invalid email shows error)
      - Test: Phone number validation
      - Test: Required fields validation
      - Test: Form submission with valid data
      - Test: Form submission calls order creation function
      - Test: Success message displays after submission
      - Use React Hook Form validation
    - `src/pages/__tests__/CheckoutPage.test.tsx`
      - Test: Multi-step form navigation works
      - Test: Cannot proceed to payment without contact info
      - Test: Order summary displays correct information
      - Test: Order saved to Firestore (mocked)
      - Test: Cart cleared after successful order
      - Integration test for full checkout flow
  - Run tests: `npm test`
  - Verification: Checkout form validates correctly and completes order

- [ ] **9.9 Unit Tests for Checkout Form Validation**
  - Files to create:
    - `src/components/cart/__tests__/CheckoutForm.test.tsx`
  - Tests:
    - Form validates required fields
    - Email field validates email format
    - Phone field validates phone format
    - Form submission calls correct functions
    - Form shows validation errors
  - Use React Testing Library form interactions
  - **Verification:** Form validation works correctly

- [ ] **9.10 Integration Test for Checkout Flow**
  - Files to create:
    - `src/pages/__tests__/CheckoutPage.test.tsx`
  - Tests:
    - Multi-step checkout progresses correctly
    - Order is saved to Firestore on completion
    - Cart is cleared after successful order
    - Success message displays after completion
  - Mock Firestore write operations
  - **Verification:** Complete checkout process functions properly

---

### ✅ PR #10: Admin Panel - Dashboard & Layout
**Branch:** `feature/admin-dashboard`  
**Description:** Create admin panel layout and dashboard with stats

#### Subtasks:
- [ ] **10.1 Add Admin Role Check**
  - Files to edit:
    - `src/types/user.ts` (add role field)
    - `src/lib/auth.ts` (check admin role function)
  - Manually set admin role in Firestore for your user

- [ ] **10.2 Create Admin Route Guard**
  - Files to create:
    - `src/components/auth/AdminRoute.tsx`
  - Check if user is authenticated AND admin

- [ ] **10.3 Create Admin Layout**
  - Files to create:
    - `src/components/admin/AdminLayout.tsx`
  - Features: Sidebar navigation, admin header

- [ ] **10.4 Install Additional ShadCN Components**
  - Command: `npx shadcn-ui@latest add table`
  - Files created in: `src/components/ui/`

- [ ] **10.5 Create Dashboard Stats Component**
  - Files to create:
    - `src/components/admin/DashboardStats.tsx`
  - Show: Total vehicles, recent inquiries, total orders
  - Use: ShadCN Card for stat cards

- [ ] **10.6 Create Admin Dashboard Page**
  - Files to create:
    - `src/pages/admin/AdminDashboard.tsx`
  - Show: Stats, recent activity

- [ ] **10.7 Add Admin Routes**
  - Files to edit:
    - `src/App.tsx` (add route for `/admin`)
  - Wrap with AdminRoute

- [ ] **10.8 Write Admin Authorization Tests**
  - Files to create:
    - `src/components/auth/__tests__/AdminRoute.test.tsx`
      - Test: Redirects non-admin users to home
      - Test: Redirects unauthenticated users to sign-in
      - Test: Renders children for authenticated admin users
      - Test: Shows loading state while checking auth
      - Mock auth context with different user roles
    - `src/lib/__tests__/auth.test.ts` (add to existing file)
      - Test: `checkAdminRole()` function returns true for admin
      - Test: `checkAdminRole()` function returns false for regular user
      - Mock Firestore user document
  - Run tests: `npm test`
  - Verification: Admin routes are properly protected

- [ ] **10.8 Unit Tests for Admin Authorization**
  - Files to create:
    - `src/components/auth/__tests__/AdminRoute.test.tsx`
    - `src/lib/__tests__/auth.test.ts`
  - Tests:
    - Admin route redirects non-admin users
    - Admin route redirects unauthenticated users
    - Admin route renders for admin users
    - isAdmin function correctly identifies admin role
  - Mock auth state with admin/non-admin users
  - **Verification:** Admin protection works correctly

---

### ✅ PR #11: Admin Panel - Vehicle Management
**Branch:** `feature/admin-vehicles`  
**Description:** Build CRUD operations for vehicle management

#### Subtasks:
- [ ] **11.1 Create Vehicle Form Component**
  - Files to create:
    - `src/components/admin/VehicleForm.tsx`
  - Fields: All vehicle properties (make, model, year, price, etc.)
  - Use: React Hook Form + Zod validation

- [ ] **11.2 Create Image Upload Component**
  - Files to create:
    - `src/components/admin/ImageUpload.tsx`
  - Features: Multi-image upload, preview, delete
  - Upload to Firebase Storage

- [ ] **11.3 Create Vehicle Table Component**
  - Files to create:
    - `src/components/admin/VehicleTable.tsx`
  - Features: List all vehicles, edit/delete actions
  - Use: ShadCN Table

- [ ] **11.4 Create Add Vehicle Page**
  - Files to create:
    - `src/pages/admin/AddVehicle.tsx`
  - Use: VehicleForm in create mode

- [ ] **11.5 Create Edit Vehicle Page**
  - Files to create:
    - `src/pages/admin/EditVehicle.tsx`
  - Use: VehicleForm in edit mode (pre-filled)

- [ ] **11.6 Create Manage Vehicles Page**
  - Files to create:
    - `src/pages/admin/ManageVehicles.tsx`
  - Show: VehicleTable with all vehicles

- [ ] **11.7 Add Admin Vehicle Routes**
  - Files to edit:
    - `src/App.tsx`
  - Routes: `/admin/vehicles`, `/admin/vehicles/add`, `/admin/vehicles/edit/:id`

- [ ] **11.8 Implement CRUD Functions**
  - Files to edit:
    - `src/lib/firestore.ts`
  - Functions: createVehicle, updateVehicle, deleteVehicle

- [ ] **11.9 Add Delete Confirmation Dialog**
  - Files to edit:
    - `src/components/admin/VehicleTable.tsx`
  - Use: ShadCN Dialog for confirmation

- [ ] **11.10 Write Admin CRUD Tests**
  - Files to create:
    - `src/lib/__tests__/firestore-crud.test.ts`
      - Test: `createVehicle()` adds vehicle to Firestore (mocked)
      - Test: `updateVehicle()` updates existing vehicle
      - Test: `deleteVehicle()` removes vehicle from Firestore
      - Test: `getVehicleById()` fetches single vehicle
      - Test: Error handling for failed operations
      - Mock all Firestore operations
    - `src/components/admin/__tests__/VehicleForm.test.tsx`
      - Test: Form renders in create mode
      - Test: Form pre-fills data in edit mode
      - Test: All required fields validated
      - Test: Price must be a positive number
      - Test: Year must be valid (1900-current year)
      - Test: Image upload triggers correctly
      - Test: Form submission calls create/update function
      - Test: Success/error messages display
    - `src/lib/__tests__/storage.test.ts`
      - Test: `uploadVehicleImages()` uploads to Firebase Storage (mocked)
      - Test: `deleteVehicleImages()` removes images
      - Test: Image compression/resizing if implemented
      - Mock Firebase Storage operations
  - Run tests: `npm test`
  - Verification: Admin can perform all CRUD operations correctly

- [ ] **11.10 Unit Tests for Vehicle CRUD Operations**
  - Files to create:
    - `src/lib/__tests__/firestore-crud.test.ts`
  - Tests:
    - createVehicle adds document to Firestore
    - updateVehicle updates existing document
    - deleteVehicle removes document
    - Functions handle errors gracefully
  - Mock Firestore operations
  - **Verification:** CRUD operations work reliably

- [ ] **11.11 Integration Test for Vehicle Form**
  - Files to create:
    - `src/components/admin/__tests__/VehicleForm.test.tsx`
  - Tests:
    - Form validates all required fields
    - Form submits with correct data format
    - Form shows validation errors
    - Edit mode pre-fills form correctly
    - Image upload triggers correctly
  - **Verification:** Admin vehicle management is functional

---

### ✅ PR #12: Responsive Design & Polish
**Branch:** `feature/responsive-polish`  
**Description:** Ensure all pages are responsive and add UI polish

#### Subtasks:
- [ ] **12.1 Audit Mobile Responsiveness**
  - Files to edit: ALL component files
  - Test each page on mobile (< 768px)
  - Fix layout issues

- [ ] **12.2 Audit Tablet Responsiveness**
  - Files to edit: ALL component files
  - Test each page on tablet (768-1024px)

- [ ] **12.3 Add Loading States**
  - Files to edit: All pages that fetch data
  - Use: ShadCN Skeleton components
  - Files: `InventoryPage.tsx`, `VehicleDetailPage.tsx`, `AdminDashboard.tsx`

- [ ] **12.4 Add Empty States**
  - Files to edit:
    - `src/pages/CartPage.tsx` (empty cart)
    - `src/pages/FavoritesPage.tsx` (no favorites)
    - `src/pages/InventoryPage.tsx` (no results)

- [ ] **12.5 Add Error Handling**
  - Files to create:
    - `src/components/ErrorBoundary.tsx`
  - Files to edit: Pages with data fetching

- [ ] **12.6 Add Toast Notifications**
  - Files to edit: All forms and actions
  - Success/error toasts for: Login, add to cart, favorites, admin actions
  - Use: ShadCN Toast / react-hot-toast

- [ ] **12.7 Optimize Images**
  - Files to edit: All image components
  - Add lazy loading: `loading="lazy"`
  - Use appropriate image sizes

- [ ] **12.8 Add Animations/Transitions**
  - Files to edit: Cards, buttons, modals
  - Subtle hover effects, smooth transitions

- [ ] **12.9 Test All User Flows**
  - Manual testing checklist:
    - [ ] Sign up → Browse → Add to cart → Checkout
    - [ ] Add to favorites → View favorites
    - [ ] Admin login → Add vehicle → Edit → Delete
    - [ ] Search and filter vehicles

---

### ✅ PR #13: Firebase Deployment & Production Build
**Branch:** `feature/deployment`  
**Description:** Deploy to Firebase Hosting and finalize production build

#### Subtasks:
- [ ] **13.1 Update Firebase Config for Production**
  - Files to edit:
    - `firebase.json` (ensure correct rewrites for SPA)
    - `.firebaserc` (confirm project ID)

- [ ] **13.2 Set Up Environment Variables**
  - Files to check:
    - `.env.local` (ensure all Firebase keys are present)
    - Document env vars in README

- [ ] **13.3 Build Production Bundle**
  - Command: `npm run build`
  - Test build locally: `npm run preview`
  - Check for errors

- [ ] **13.4 Optimize Build**
  - Files to edit:
    - `vite.config.ts` (add build optimizations if needed)
  - Check bundle size

- [ ] **13.5 Test Production Build Locally**
  - Test all routes work
  - Test auth flows
  - Test admin panel

- [ ] **13.6 Deploy to Firebase**
  - Command: `firebase deploy --only hosting`
  - Test deployed site

- [ ] **13.7 Deploy Firestore Rules**
  - Command: `firebase deploy --only firestore:rules`
  - Verify rules are working

- [ ] **13.8 Deploy Storage Rules**
  - Command: `firebase deploy --only storage`
  - Verify image upload works in production

- [ ] **13.9 Seed Production Database**
  - Run seed script to populate Firestore with vehicles
  - Files: `src/data/seedVehicles.ts`

- [ ] **13.10 Create Production README**
  - Files to edit:
    - `README.md`
  - Add: Project description, features, tech stack, setup instructions
  - Add: Live demo link

---

### ✅ PR #14: (STRETCH GOAL) 3D Vehicle Viewer
**Branch:** `feature/3d-viewer`  
**Description:** Add interactive 3D vehicle viewer with Three.js

#### Subtasks:
- [ ] **14.1 Install Three.js Libraries**
  - Command: `npm install three @react-three/fiber @react-three/drei`

- [ ] **14.2 Source/Create 3D Models**
  - Download free car models (glTF format)
  - Or create simple car model
  - Place in: `public/models/`

- [ ] **14.3 Create 3D Viewer Component**
  - Files to create:
    - `src/components/vehicles/Vehicle3DViewer.tsx`
  - Features: Orbit controls, lighting, model loading

- [ ] **14.4 Add Basic Interactions**
  - Files to edit:
    - `src/components/vehicles/Vehicle3DViewer.tsx`
  - Features: Rotate, zoom, pan

- [ ] **14.5 Add Interactive Elements (If Time)**
  - Open doors, trunk, hood
  - Camera presets (front, side, interior)
  - Requires more complex 3D models

- [ ] **14.6 Integrate into Vehicle Detail Page**
  - Files to edit:
    - `src/pages/VehicleDetailPage.tsx`
  - Add tab or toggle for 3D view

- [ ] **14.7 Optimize 3D Performance**
  - Lazy load 3D viewer
  - Optimize model sizes
  - Add loading state for model

- [ ] **14.8 Make 3D Viewer Responsive**
  - Test on mobile devices
  - Adjust controls for touch

---

## Git Workflow

### Branch Naming Convention
- Feature branches: `feature/descriptive-name`
- Bug fixes: `fix/issue-description`
- Main branch: `main`

### Commit Message Format
```
<type>: <short description>

<optional longer description>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat: add user authentication with Firebase`
- `fix: resolve cart count display issue`
- `docs: update README with setup instructions`

### PR Process
1. Create feature branch from `main`
2. Complete all subtasks in PR
3. Test functionality locally
4. Commit changes with clear messages
5. Push branch to GitHub
6. Create Pull Request
7. Review changes
8. Merge to `main`
9. Delete feature branch
10. Pull latest `main` before starting next PR

---

## Testing Checklist (Before Each PR)

### Manual Testing
- [ ] All new components render without errors
- [ ] Forms validate correctly
- [ ] Firebase operations work (read/write)
- [ ] Auth flows work (sign in/out)
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Routes navigate correctly

### Automated Testing
- [ ] Run `npm test` - all unit tests pass
- [ ] Run `npm run test:coverage` - check coverage reports
- [ ] New components have corresponding tests
- [ ] Critical business logic is tested
- [ ] Edge cases are covered
- [ ] Mock Firebase operations properly
- [ ] No flaky tests (tests pass consistently)
- [ ] **Unit tests pass (if PR includes tests): `npm test`**
- [ ] **Test coverage meets requirements (if applicable)**
- [ ] **Mock Firebase services appropriately in tests**

---

## Estimated Timeline

| PR | Description | Estimated Time | Testing Time |
|----|-------------|----------------|--------------|
| 1 | Project Setup | 1-2 hours | +0.5 hours |
| 2 | Firebase Config | 1 hour | +0.5 hours |
| 3 | Authentication | 2 hours | +1 hour |
| 4 | Layout & Nav | 1-2 hours | +0.5 hours |
| 5 | Homepage | 1-2 hours | - |
| 6 | Vehicle Inventory | 2-3 hours | +1 hour |
| 7 | Vehicle Detail | 1-2 hours | - |
| 8 | Cart & Favorites | 2 hours | +1 hour |
| 9 | Checkout | 1-2 hours | +1 hour |
| 10 | Admin Dashboard | 1 hour | +0.5 hours |
| 11 | Admin Vehicles | 2-3 hours | +1 hour |
| 12 | Responsive Polish | 2-3 hours | - |
| 13 | Deployment | 1 hour | - |
| **Total** | **Core Features** | **18-25 hours** | **+7.5 hours** |
| | **With Testing** | **25.5-32.5 hours** | |
| 14 | 3D Viewer (Stretch) | 4-6 hours | - |

---

## Testing Strategy Summary

### PRs with Unit Tests (7 PRs):
- **PR #1:** Utility function tests (cn helper)
- **PR #2:** Firestore/Storage helper function tests
- **PR #3:** Auth context and authentication flow tests
- **PR #4:** Layout component rendering tests
- **PR #6:** Vehicle filtering logic and component tests
- **PR #8:** Cart and favorites context tests
- **PR #9:** Checkout form validation tests
- **PR #10:** Admin authorization tests
- **PR #11:** CRUD operation tests

### PRs without Tests (7 PRs):
- **PR #5:** Homepage (primarily UI/layout, visual testing more appropriate)
- **PR #7:** Vehicle Detail (image gallery, visual features)
- **PR #12:** Responsive Polish (visual regression testing more appropriate)
- **PR #13:** Deployment (infrastructure, not code logic)
- **PR #14:** 3D Viewer (complex rendering, manual testing more practical)

### Test Coverage Goals:
- **Critical Business Logic:** 100% (auth, cart, checkout, CRUD)
- **Helper Functions:** 100% (utils, Firestore, storage)
- **Context/State Management:** 100% (auth, cart, favorites)
- **Components:** ~70% (focus on interactive components)
- **Overall Target:** 70-80% code coverage

### Running Tests:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- src/lib/__tests__/utils.test.ts
```

---

## Test Files Reference

### Complete List of Test Files to Create:

#### PR #1 - Setup
- `vitest.config.ts` - Vitest configuration
- `src/test/setup.ts` - Testing library setup
- `src/test/test-utils.tsx` - Custom render with providers

#### PR #2 - Firebase & Utils
- `src/lib/__tests__/utils.test.ts` - Utility functions

#### PR #3 - Authentication
- `src/lib/__tests__/auth.test.ts` - Auth helper functions
- `src/components/auth/__tests__/SignInForm.test.tsx` - Sign in form
- `src/components/auth/__tests__/ProtectedRoute.test.tsx` - Protected route guard

#### PR #4 - Layout
- `src/components/layout/__tests__/Header.test.tsx` - Header component
- `src/components/layout/__tests__/Footer.test.tsx` - Footer component

#### PR #6 - Vehicle Inventory
- `src/components/vehicles/__tests__/VehicleCard.test.tsx` - Vehicle card display
- `src/components/vehicles/__tests__/VehicleFilter.test.tsx` - Filter functionality
- `src/hooks/__tests__/useVehicles.test.ts` - Vehicle fetching and filtering

#### PR #8 - Cart & Favorites
- `src/hooks/__tests__/useCart.test.ts` - Cart operations
- `src/hooks/__tests__/useFavorites.test.ts` - Favorites operations
- `src/components/cart/__tests__/CartSummary.test.tsx` - Cart summary display

#### PR #9 - Checkout
- `src/components/cart/__tests__/CheckoutForm.test.tsx` - Form validation
- `src/pages/__tests__/CheckoutPage.test.tsx` - Full checkout flow

#### PR #10 - Admin Dashboard
- `src/components/auth/__tests__/AdminRoute.test.tsx` - Admin authorization

#### PR #11 - Admin CRUD
- `src/lib/__tests__/firestore-crud.test.ts` - CRUD operations
- `src/lib/__tests__/storage.test.ts` - Image upload/storage
- `src/components/admin/__tests__/VehicleForm.test.tsx` - Vehicle form validation

**Total Test Files:** ~20 test files covering critical functionality

---

## Progress Tracking

**Current PR:** ___________  
**Completed PRs:** ___/13 (14 if 3D viewer)  
**Estimated Completion:** ____%

---

**Document Version:** 1.0  
**Last Updated:** November 18, 2025  
**Status:** Ready for Development 🚀
