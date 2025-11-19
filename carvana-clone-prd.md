# Carvana Clone - Product Requirements Document

## Project Overview

**Project Name:** Carvana Clone  
**Timeline:** Short-term (Interview Preparation)  
**Target:** Demonstrate full-stack development capabilities for Software Engineer role at Carvana  
**Focus:** Build a functional e-commerce platform for browsing and purchasing used cars online

---

## User Stories

### Primary User Persona: Car Buyer (Customer)
*As a potential car buyer, I want to...*

1. **Browse Inventory**
   - View a visually appealing homepage with featured vehicles
   - Filter cars by type/style (SUVs, Sedans, Trucks, etc.)
   - Search for specific makes and models
   - View detailed vehicle information including photos, specs, and pricing

2. **Vehicle Search & Discovery**
   - Browse vehicles by popular makes and models
   - Filter by price range, year, mileage, and location
   - See recommended vehicles based on popular styles
   - View high-quality vehicle images in a gallery format

3. **Vehicle Details**
   - See comprehensive vehicle specifications (year, make, model, mileage, price)
   - View multiple photos of each vehicle
   - Understand available features and condition reports
   - See pricing information clearly

4. **User Experience**
   - Navigate an intuitive, modern interface
   - Experience fast page loads and smooth interactions
   - View the site responsively on desktop, tablet, and mobile devices
   - Access information without requiring account creation (for MVP)

### Secondary User Persona: Site Administrator
*As an administrator, I want to...*

1. **Content Management**
   - Manage vehicle inventory (add, edit, delete vehicles)
   - Upload vehicle photos and details
   - Update pricing and availability
   - View and manage customer inquiries

2. **Authentication & Access**
   - Secure admin login
   - Protected admin routes
   - Role-based access control

---

## Key Features (MVP)

### 1. Homepage
- **Hero Section**
  - Large banner with search functionality
  - Prominent call-to-action
  - Visual appeal with hero image/vehicle showcase
  
- **Popular Vehicle Styles Grid**
  - Visual grid showing different vehicle categories (SUVs, Sedans, Trucks, Minivans, etc.)
  - Clickable cards leading to filtered results
  - Icon/image representation for each category

- **Featured Sections**
  - "Finance with Carvana" info card
  - "Sell or Trade Your Car" info card
  - Financing and insurance information blocks
  - Value proposition highlights (delivery, cars under $20k, shop test drive)

### 2. Vehicle Inventory Page
- **Vehicle Grid/List View**
  - Card-based layout displaying vehicles
  - Each card shows: vehicle image, make/model, year, price, key specs
  - Responsive grid (3-4 columns on desktop, 2 on tablet, 1 on mobile)

- **Search & Filter Bar**
  - Search by make, model, or keyword
  - Filter controls (price range, year, mileage, vehicle type)
  - Sort options (price: low to high, high to low, year, mileage)
  - Clear filters button

### 3. Vehicle Detail Page
- **Vehicle Information**
  - Large image gallery (swipeable/clickable)
  - Vehicle title (Year, Make, Model, Trim)
  - Price prominently displayed
  - Key specifications:
    - Mileage
    - Exterior/Interior color
    - Transmission type
    - Fuel type
    - Drive type (AWD, FWD, RWD)
  
- **Call-to-Actions**
  - "Get Pre-Qualified" button
  - "Schedule Test Drive" button
  - "Get More Info" button
  - Favorite/Save vehicle button

### 4. Navigation & Layout
- **Header Navigation**
  - Logo (links to homepage)
  - Main navigation: Search Cars, Sell/Trade, Financing
  - Icons: Favorites, User Account, Menu
  - Sticky header on scroll

- **Footer**
  - Company information links
  - Support and contact information
  - Social media links
  - Legal links (Privacy, Terms)

### 5. Responsive Design
- Mobile-first approach
- Breakpoints for mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- Touch-friendly interactions
- Optimized images for different screen sizes

### 6. User Authentication
- **Sign Up / Sign In**
  - Email and password authentication
  - Google OAuth integration
  - Password reset functionality
  - Protected routes for authenticated users

- **User Profile**
  - View and edit profile information
  - Saved favorite vehicles
  - View inquiry history

### 7. Admin Panel
- **Protected Admin Routes**
  - Admin-only access with role-based authentication
  - Secure dashboard

- **Vehicle Management**
  - Add new vehicles with form (title, price, specs, images)
  - Edit existing vehicle information
  - Delete vehicles from inventory
  - Upload multiple images per vehicle
  - Manage vehicle status (available, sold, pending)

- **Dashboard Overview**
  - Total vehicles count
  - Recent inquiries
  - Quick actions

### 8. E-commerce Features
- **Shopping Cart / Checkout Flow**
  - Add vehicle to cart (single item)
  - Review order summary
  - Contact information form
  - Financing options display
  - Mock payment interface (no real processing)
  - Order confirmation page

- **Favorites / Wishlist**
  - Save vehicles to favorites (requires login)
  - View all saved vehicles
  - Remove from favorites

- **Inquiry System**
  - "Get More Info" form on vehicle details
  - Contact seller functionality
  - Store inquiries in Firestore

---

## Tech Stack

### Frontend
- **Framework:** React 18+ with Vite
  - Fast build times and hot module replacement
  - Modern development experience
  - Optimized production builds

- **Routing:** React Router v6
  - Client-side navigation
  - Dynamic route parameters for vehicle details

- **Styling:** Tailwind CSS + ShadCN UI
  - Tailwind for utility-first rapid development
  - ShadCN UI for modern, accessible component library
  - Customizable, copy-paste components
  - Beautiful default styling
  - Responsive design utilities
  - Custom theme configuration
  - Consistent design system

- **State Management:** React Context API / Zustand (lightweight)
  - Auth context (user state, login/logout)
  - Vehicle filters and search state
  - Shopping cart state
  - Favorites/wishlist management
  - Avoid Redux overhead for this scope

- **Image Optimization:** 
  - Lazy loading with React Lazy
  - Optimized images via Cloudinary/CDN (or local optimization)

### Backend & Data
- **Firebase Backend Services:**
  - **Firebase Authentication:** User auth (email/password, Google OAuth)
  - **Firestore Database:** 
    - Vehicle inventory storage
    - User profiles and favorites
    - Order/inquiry records
    - Admin user management
  - **Firebase Storage:** Vehicle image uploads
  - **Security Rules:** Firestore and Storage security rules

- **Data Structure:**
  ```
  Collections:
  - vehicles (id, title, price, specs, images[], status, createdAt)
  - users (id, email, displayName, role, favorites[], createdAt)
  - inquiries (id, vehicleId, userId, message, status, createdAt)
  - orders (id, vehicleId, userId, contactInfo, status, createdAt)
  ```

- **Initial Mock Data:** Seed Firestore with sample vehicles

### Deployment
- **Hosting:** Firebase Hosting
  - Fast global CDN
  - SSL certificate included
  - Simple deployment with Firebase CLI
  - Free tier sufficient for demo

- **Build:** Vite production build
  - Code splitting
  - Asset optimization
  - Environment variable management

### Additional Libraries
- **UI Components:**
  - **ShadCN UI** (primary component library)
    - Button, Card, Dialog, Form components
    - Input, Select, Checkbox components
    - Toast notifications
    - Tabs, Accordion
  - React Icons (icon library)
  - Swiper or React Slick (image carousels)

- **Firebase SDK:**
  - firebase/auth
  - firebase/firestore
  - firebase/storage
  - firebase/app

- **Forms & Validation:**
  - React Hook Form (form management)
  - Zod (schema validation with ShadCN forms)

- **Utilities:**
  - date-fns or day.js (date formatting)
  - clsx (conditional class names)
  - react-hot-toast (notifications)

---

## Out of Scope (V1)

### Not Implementing in Initial Version:
1. **Advanced Payment Processing**
   - Real payment gateway integration (Stripe/PayPal)
   - Actual money transactions
   - Financing application processing (mock only)
   - Payment verification

2. **Complex E-commerce Features**
   - Trade-in evaluation system
   - Real delivery scheduling
   - Vehicle history reports integration (Carfax)
   - Warranty options
   - Multi-vehicle comparison tool

3. **Advanced Admin Features**
   - Analytics dashboard with charts
   - Bulk vehicle upload
   - Advanced reporting
   - User management interface
   - Email marketing tools

4. **Third-party Integrations**
   - Real financing provider APIs
   - SMS notifications
   - Email service (SendGrid, etc.)
   - Live chat support
   - CRM integration

5. **SEO & Marketing**
   - Server-side rendering for SEO
   - Meta tags optimization
   - Google Analytics integration
   - A/B testing framework
   - Blog/content management

6. **Advanced Features (Stretch Goals)**
   - **3D Interactive Vehicle Viewer** ⭐
     - Interactive 3D models with Three.js / React Three Fiber
     - Open/close doors, trunk, hood
     - Interior exploration
     - 360° rotation
     - *This is a stretch goal - implement if time permits*
   
   - Virtual test drive scheduling
   - Live inventory updates
   - Advanced search with NLP
   - Mobile app (React Native)

---

## Tech Stack Considerations & Potential Pitfalls

### React + Vite
**Pros:**
- ✅ Lightning-fast development server and HMR
- ✅ Modern build tooling optimized for React
- ✅ Smaller bundle sizes compared to Create React App
- ✅ Aligns with Carvana's tech stack (React mentioned in brief)
- ✅ Easy configuration and plugin ecosystem

**Cons:**
- ⚠️ Newer than CRA, some legacy tutorials may not apply
- ⚠️ Requires understanding of ES modules
- ⚠️ SSR/SSG requires additional setup (not needed for this project)

**Mitigation:**
- Use well-documented Vite React template
- Follow official Vite documentation
- Good community support and examples available

### Tailwind CSS + ShadCN UI
**Pros:**
- ✅ Rapid prototyping and development
- ✅ ShadCN provides beautiful, accessible components
- ✅ Copy-paste component model (no package bloat)
- ✅ Full customization - components are in your codebase
- ✅ Consistent design system out of the box
- ✅ Responsive design utilities built-in
- ✅ TypeScript support with ShadCN
- ✅ Smaller production bundle with PurgeCSS
- ✅ Works perfectly with React Hook Form + Zod

**Cons:**
- ⚠️ Class names can become verbose
- ⚠️ Initial setup required for ShadCN (components.json config)
- ⚠️ Need to manually copy components into project
- ⚠️ Can lead to className soup if not organized

**Mitigation:**
- Extract common patterns to reusable components
- Use @apply directive for repeated patterns
- Use clsx/cn utility for conditional class management
- Follow ShadCN's component composition patterns
- Keep components organized in /components/ui folder

### Firebase Hosting
**Pros:**
- ✅ Extremely simple deployment process
- ✅ Fast global CDN
- ✅ Free tier generous for demo projects
- ✅ Automatic SSL certificates
- ✅ Preview channels for different branches
- ✅ Integration with Firebase CLI

**Cons:**
- ⚠️ Primarily for static hosting (SPA works fine)
- ⚠️ No built-in server-side rendering
- ⚠️ Limited control over server configuration
- ⚠️ Redirects/rewrites handled via firebase.json

**Mitigation:**
- Configure proper rewrites for SPA routing in firebase.json
- Use Firebase CLI for automated deployments
- Great for demo/portfolio projects

### Firebase Backend (Auth + Firestore + Storage)
**Pros:**
- ✅ Quick setup - no backend code needed
- ✅ Authentication built-in (email, Google OAuth)
- ✅ Real-time database capabilities
- ✅ Generous free tier (Spark plan)
- ✅ Automatic scaling
- ✅ Security rules for data protection
- ✅ File storage included
- ✅ Perfect for MVP and demos

**Cons:**
- ⚠️ Vendor lock-in to Google ecosystem
- ⚠️ Query limitations compared to SQL
- ⚠️ Can become expensive at scale
- ⚠️ NoSQL structure requires careful planning
- ⚠️ Security rules can be complex

**Mitigation:**
- Plan Firestore data structure upfront
- Write security rules from the start
- Use Firebase emulators for local development
- Structure collections for efficient queries
- Monitor usage to stay within free tier
- Document data models clearly

### State Management: Context/Zustand vs Redux
**Pros:**
- ✅ Simpler setup and less boilerplate
- ✅ Sufficient for application scale
- ✅ Zustand: tiny bundle size (< 1kb)
- ✅ Faster development time
- ✅ Works well with Firebase real-time updates

**Cons:**
- ⚠️ Context can cause re-render issues if not optimized
- ⚠️ Less structured than Redux for large apps
- ⚠️ Carvana uses microservices (might expect Redux knowledge)

**Mitigation:**
- Use Zustand for better performance than Context
- Structure stores logically (authStore, vehicleStore, cartStore)
- Use React Context for auth state
- Mention Redux familiarity in interview if asked
- Zustand pairs well with Firebase listeners

---

## Development Phases

### Phase 1: Foundation & Setup (Hours 1-3)
- Set up Vite + React project
- Install and configure Tailwind CSS
- Set up ShadCN UI (init, install base components)
- Configure Firebase project (Auth, Firestore, Storage, Hosting)
- Set up Firebase emulators for local development
- Create basic routing structure (React Router)
- Design component hierarchy and folder structure
- Set up authentication context
- Create color scheme and design tokens
- Install additional libraries (React Hook Form, Zod, etc.)

### Phase 2: Authentication & Core UI (Hours 4-6)
- Implement Firebase Authentication
  - Sign up / Sign in forms with ShadCN
  - Google OAuth integration
  - Password reset
  - Protected routes
- Build Navigation Header (with auth state)
- Create Footer component
- Set up Firestore security rules
- Seed initial vehicle data to Firestore

### Phase 3: Vehicle Features (Hours 7-10)
- Build Homepage
  - Hero section with search
  - Popular vehicle styles grid
  - Featured sections
- Implement Vehicle Inventory Page
  - Fetch vehicles from Firestore
  - Vehicle card grid with images
  - Search and filter functionality
  - Real-time updates
- Create Vehicle Detail Page
  - Image gallery
  - Vehicle specifications
  - Call-to-action buttons
  - Inquiry form

### Phase 4: Admin Panel (Hours 11-13)
- Create Admin Dashboard layout
- Implement vehicle management
  - Add vehicle form (with image upload to Storage)
  - Edit vehicle functionality
  - Delete vehicle
  - List all vehicles with actions
- Admin authentication check
- Protected admin routes

### Phase 5: E-commerce Features (Hours 14-16)
- Shopping cart / Checkout flow
  - Add to cart functionality
  - Cart page with order summary
  - Contact information form
  - Mock payment interface
  - Order confirmation
- Favorites / Wishlist
  - Add to favorites (Firestore)
  - View favorites page
  - Remove from favorites
- Save orders to Firestore

### Phase 6: Polish & Deployment (Hours 17-20)
- Responsive design refinement across all pages
- Image optimization and lazy loading
- Add loading states and skeletons
- Error handling and validation
- Toast notifications for actions
- Performance optimization
- Test authentication flows
- Test admin features
- Firebase deployment
  - Configure firebase.json
  - Deploy to Firebase Hosting
  - Test production build

### Phase 7: Stretch Goal - 3D Viewer (If Time Permits)
- Install Three.js / React Three Fiber
- Source or create 3D car model
- Implement basic 3D viewer with rotation
- Add interactive controls (if time allows)
- Integrate into vehicle detail page

---

## Success Metrics

### Technical Demonstration:
- Clean, readable code following React best practices
- Full authentication system with Firebase
- Working admin panel with CRUD operations
- Functional checkout flow (mock payments)
- Real-time Firestore integration
- Responsive design working across all device sizes
- Fast load times (< 3s initial load)
- Smooth interactions and transitions
- Proper component composition and reusability
- Security rules properly configured

### Interview Presentation:
- Articulate technical decisions and trade-offs
- Explain full-stack architecture (React + Firebase)
- Discuss Firestore data modeling decisions
- Demonstrate authentication flow and security
- Show admin functionality and role-based access
- Explain how this could integrate with microservices architecture
- Discuss scalability considerations
- Show understanding of Carvana's tech stack (C#, React, Azure)

---

## Key Takeaways for Interview

### Technical Alignment:
- **React** - Matches Carvana's frontend stack
- **Modern tooling** - Vite, ShadCN UI, current best practices
- **Full-stack capabilities** - Firebase backend demonstrates backend understanding
- **Microservices-ready** - Firebase can be replaced with REST/GraphQL APIs
- **Scalable patterns** - Component design supports growth
- **Security-conscious** - Authentication, protected routes, Firestore rules

### Talking Points:
1. "I built a full-stack e-commerce platform using React and Firebase, demonstrating end-to-end development capabilities"
2. "Implemented authentication, admin panel, and real-time database - showing I understand backend concepts even though Carvana uses C#/Azure"
3. "Firebase Firestore can easily be swapped for REST APIs calling C# microservices - the React layer stays the same"
4. "Used ShadCN UI for modern, accessible components - similar to how Carvana might use a component library"
5. "Implemented role-based access control and security rules, understanding security is critical for e-commerce"
6. "Structured data models for NoSQL but understand how this would translate to SQL/relational databases"
7. "Used modern React patterns (hooks, context, functional components) that align with current best practices"
8. "Built responsive, mobile-first UI matching Carvana's approach"
9. "Rapid development timeline shows I can move fast and deliver MVPs"
10. "If we have time, I'd add 3D interactive vehicle viewer using Three.js - showing advanced feature capability"

### Architecture Discussion Points:
- **Frontend**: React + Vite + Tailwind + ShadCN
- **State Management**: Context API + Zustand (could discuss Redux if asked)
- **Backend**: Firebase (but understand microservices architecture)
- **Database**: Firestore NoSQL (can discuss SQL alternatives)
- **Auth**: Firebase Auth (understand OAuth, JWT, session management)
- **Storage**: Firebase Storage (understand CDN, S3-like services)
- **Deployment**: Firebase Hosting (understand CI/CD, Azure deployment)

---

## Next Steps

After reviewing this PRD:
1. ✅ Confirm tech stack choices
2. ✅ Finalize MVP feature list  
3. Set up development environment
4. Create Firebase project and configure services
5. Initialize Vite + React project
6. Set up ShadCN UI
7. Plan Firestore data structure
8. Begin Phase 1 development

---

**Document Version:** 2.0  
**Last Updated:** November 18, 2025  
**Timeline:** One-night build (approx. 16-20 hours) + stretch goal (3D viewer) if time permits  
**Status:** Ready for Development 🚀
