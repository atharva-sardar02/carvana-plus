# System Patterns: Carvana Clone

## Architecture Overview

This application follows a **client-side rendered (CSR) Single Page Application (SPA)** architecture with Firebase Backend-as-a-Service (BaaS).

```
┌─────────────────────────────────────────────────────┐
│                     Client Layer                     │
│  React 18 + TypeScript + Vite + Tailwind + ShadCN  │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐│
│  │   Pages      │  │  Components  │  │  Hooks    ││
│  │              │  │              │  │           ││
│  │ - HomePage   │  │ - VehicleCard│  │ - useAuth ││
│  │ - Inventory  │  │ - Header     │  │ - useCart ││
│  │ - Detail     │  │ - Forms      │  │ - useVeh..││
│  │ - Admin      │  │ - Layout     │  │           ││
│  └──────────────┘  └──────────────┘  └───────────┘│
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │         Context API / State Management        │  │
│  │  - AuthContext  - CartContext  - Favorites   │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                          │
                          │ Firebase SDK
                          ▼
┌─────────────────────────────────────────────────────┐
│              Firebase Backend Services               │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐│
│  │    Auth      │  │  Firestore   │  │  Storage  ││
│  │              │  │              │  │           ││
│  │ - Email/Pass │  │ - vehicles   │  │ - Images  ││
│  │ - Google OAuth│  │ - users      │  │           ││
│  │ - JWT Tokens │  │ - orders     │  │           ││
│  │              │  │ - inquiries  │  │           ││
│  └──────────────┘  └──────────────┘  └───────────┘│
│                                                      │
│           Security Rules (Firestore + Storage)       │
└─────────────────────────────────────────────────────┘
                          │
                          │ Firebase Hosting
                          ▼
                   Production Deployment
```

## Key Technical Decisions

### 1. React 18 + Vite
**Decision:** Use Vite instead of Create React App  
**Rationale:**
- Lightning-fast HMR (Hot Module Replacement)
- Optimized production builds
- Modern ES modules approach
- Better developer experience
- Aligns with current industry trends

**Trade-offs:**
- Less mature ecosystem than CRA
- May need custom configuration for edge cases
- Worth it for speed and modern tooling

### 2. TypeScript
**Decision:** Full TypeScript implementation  
**Rationale:**
- Type safety reduces runtime errors
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring
- Industry standard for React apps

**Patterns:**
- Strict type checking enabled
- Interface-based type definitions
- Generic types for reusable components
- Type guards for Firebase data

### 3. Tailwind CSS + ShadCN UI
**Decision:** Utility-first CSS + component library  
**Rationale:**
- Rapid development with utility classes
- ShadCN provides accessible, customizable components
- No package bloat (copy-paste components)
- Consistent design system
- Mobile-first responsive utilities

**Patterns:**
- Use ShadCN for core UI components
- Tailwind for custom styling and layout
- `cn()` utility for conditional classes
- Component composition over customization

### 4. Firebase Backend
**Decision:** Firebase instead of custom backend  
**Rationale:**
- Rapid development (no backend code)
- Built-in authentication
- Real-time database capabilities
- Generous free tier
- Automatic scaling
- Perfect for MVP/demo

**Trade-offs:**
- Vendor lock-in to Google
- NoSQL query limitations
- Migration to custom backend requires refactoring

**Migration Path:** Firebase SDK calls can be abstracted into service layer, making future migration to REST/GraphQL APIs straightforward.

### 5. State Management: Context API
**Decision:** React Context over Redux  
**Rationale:**
- Sufficient for application complexity
- Built into React (no dependencies)
- Simpler than Redux for small-medium apps
- Works well with Firebase real-time updates

**Patterns:**
- Separate contexts for distinct concerns (Auth, Cart, Favorites)
- Custom hooks to consume contexts
- Memoization to prevent unnecessary re-renders

**When to Consider Redux:**
- 10+ global state slices
- Complex state interactions
- Time-travel debugging needed

## Component Architecture

### Component Hierarchy

```
App
├── MainLayout
│   ├── Header (with auth state)
│   ├── {children} (pages)
│   └── Footer
├── Routes
│   ├── Public Routes
│   │   ├── HomePage
│   │   ├── InventoryPage
│   │   ├── VehicleDetailPage
│   │   ├── SignInPage
│   │   └── SignUpPage
│   ├── Protected Routes
│   │   ├── CartPage
│   │   ├── CheckoutPage
│   │   └── FavoritesPage
│   └── Admin Routes
│       ├── AdminDashboard
│       ├── ManageVehicles
│       ├── AddVehicle
│       └── EditVehicle
```

### Component Patterns

**1. Composition Pattern**
```typescript
// Favor composition over prop drilling
<VehicleCard>
  <VehicleImage />
  <VehicleInfo />
  <VehicleActions />
</VehicleCard>
```

**2. Container/Presenter Pattern**
```typescript
// Pages = Containers (data fetching, state)
// Components = Presenters (UI rendering)

// Container (Page)
const InventoryPage = () => {
  const { vehicles, loading } = useVehicles();
  return <VehicleGrid vehicles={vehicles} loading={loading} />;
}

// Presenter (Component)
const VehicleGrid = ({ vehicles, loading }) => {
  // Pure UI rendering
}
```

**3. Custom Hooks Pattern**
```typescript
// Extract logic into reusable hooks
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be within AuthProvider');
  return context;
}
```

**4. Route Guards Pattern**
```typescript
// ProtectedRoute: Redirect if not authenticated
// AdminRoute: Redirect if not admin
<Route element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
<Route element={<AdminRoute><AdminDashboard /></AdminRoute>} />
```

## Data Flow Patterns

### Authentication Flow
```
1. User enters credentials
2. SignInForm calls auth.signIn()
3. Firebase Auth validates
4. AuthContext updates user state
5. Token stored in Firebase Auth
6. Protected routes now accessible
7. Header displays user info
```

### Vehicle Data Flow
```
1. useVehicles hook fetches from Firestore
2. Real-time listener for updates
3. Client-side filtering/search
4. VehicleGrid renders cards
5. Click card → navigate to detail page
6. VehicleDetailPage fetches single vehicle by ID
```

### Shopping Cart Flow
```
1. Add to Cart → CartContext.addItem()
2. Cart state updates (Context)
3. Header badge shows count
4. CartPage displays items
5. Checkout → create order in Firestore
6. Clear cart → CartContext.clearCart()
```

### Admin CRUD Flow
```
1. Admin navigates to Manage Vehicles
2. Fetch all vehicles (admin has read access)
3. Add Vehicle → VehicleForm → Firestore + Storage (images)
4. Edit Vehicle → Pre-fill form → Update Firestore
5. Delete Vehicle → Confirmation → Remove from Firestore + Storage
```

## Security Patterns

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Vehicles: Public read, admin write
    match /vehicles/{vehicleId} {
      allow read: if true;
      allow write: if request.auth != null && 
                   get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users: Own data only
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders: Authenticated users
    match /orders/{orderId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /vehicles/{vehicleId}/{imageId} {
      allow read: if true;
      allow write: if request.auth != null && 
                   firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### Client-Side Route Protection
```typescript
// ProtectedRoute checks authentication
// AdminRoute checks authentication + role

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/signin" />;
  if (!isAdmin) return <Navigate to="/" />;
  
  return children;
}
```

## Performance Patterns

### Code Splitting
```typescript
// Lazy load pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const Vehicle3DViewer = lazy(() => import('./components/vehicles/Vehicle3DViewer'));

// Suspense with loading fallback
<Suspense fallback={<PageSkeleton />}>
  <AdminDashboard />
</Suspense>
```

### Image Optimization
```typescript
// Lazy loading images
<img src={imageUrl} alt={alt} loading="lazy" />

// Firebase Storage: Store multiple sizes
// Cloudinary integration (optional)
```

### Firestore Query Optimization
```typescript
// Index commonly filtered fields
// Limit results with pagination
// Use composite indexes for multiple filters
const vehiclesQuery = query(
  vehiclesCollection,
  where('price', '<=', maxPrice),
  orderBy('price', 'desc'),
  limit(20)
);
```

## Error Handling Patterns

### API Errors
```typescript
try {
  await createVehicle(data);
  toast.success('Vehicle added successfully');
} catch (error) {
  console.error('Error creating vehicle:', error);
  toast.error('Failed to add vehicle. Please try again.');
}
```

### Form Validation
```typescript
// Zod schema with React Hook Form
const vehicleSchema = z.object({
  make: z.string().min(1, 'Make is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  price: z.number().positive('Price must be positive'),
});
```

### Error Boundaries
```typescript
// Catch React render errors
<ErrorBoundary fallback={<ErrorPage />}>
  <App />
</ErrorBoundary>
```

## Testing Patterns

### Unit Tests
- Helper functions (utils, auth, firestore)
- Custom hooks (useAuth, useCart, useVehicles)
- Business logic (filtering, validation)

### Component Tests
- Render tests (components display correctly)
- User interaction tests (click, form submission)
- State change tests (favorites toggle, cart update)

### Integration Tests
- Full user flows (auth, checkout)
- Multi-component interactions
- Context provider tests

### Mocking Strategy
```typescript
// Mock Firebase services
vi.mock('firebase/auth');
vi.mock('firebase/firestore');

// Mock context providers
const mockAuthContext = {
  user: { uid: '123', email: 'test@test.com' },
  signIn: vi.fn(),
  signOut: vi.fn(),
};
```

## Deployment Pattern

### Development → Production Pipeline
```
1. Local development (npm run dev)
2. Run tests (npm test)
3. Build production (npm run build)
4. Preview locally (npm run preview)
5. Deploy to Firebase (firebase deploy)
6. Verify in production
```

### Environment Variables
```
.env.local (development)
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- etc.

Firebase Environment Config (production)
- Set in Firebase Console
```

## Scalability Considerations

### Current Architecture Limitations
- Client-side rendering (not SEO-optimized)
- Firebase free tier limits
- NoSQL query limitations
- No server-side validation

### Migration Path to Production
1. **Backend Migration**
   - Replace Firebase with REST API (Node.js, C#, etc.)
   - Abstract data layer (service pattern)
   - Keep React frontend unchanged

2. **Database Migration**
   - Move to PostgreSQL/SQL Server
   - Maintain same data models
   - Add server-side validation

3. **Rendering Strategy**
   - Add Next.js for SSR/SSG
   - Improve SEO
   - Keep component library

4. **Scale Considerations**
   - Add Redis for caching
   - CDN for images
   - Load balancer for API
   - Database replication

