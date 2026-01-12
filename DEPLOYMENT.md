# 🚀 Deployment Guide - Carvana Plus

This guide covers deploying Carvana Plus to Firebase Hosting for production use.

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Node.js 18+ installed
- ✅ Firebase CLI installed (`npm install -g firebase-tools`)
- ✅ Firebase project created
- ✅ Environment variables configured in `.env.local`
- ✅ Firebase services enabled:
  - Authentication (Email/Password + Google)
  - Cloud Firestore
  - Firebase Storage
  - Firebase Hosting

## 🔧 Pre-Deployment Checklist

### 1. Verify Environment Variables

Ensure `.env.local` contains all required Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 2. Firebase Login

```bash
firebase login
```

### 3. Initialize Firebase Project (if not done)

```bash
firebase use --add
```

Select your Firebase project from the list.

### 4. Deploy Security Rules

**Critical:** Deploy security rules BEFORE deploying the app:

```bash
firebase deploy --only firestore:rules,storage:rules
```

This ensures:
- ✅ Firestore data is protected
- ✅ Storage files have proper access control
- ✅ Admin-only operations are secured
- ✅ User data privacy is maintained

### 5. Create Firestore Indexes (if needed)

```bash
firebase deploy --only firestore:indexes
```

## 🏗️ Building for Production

### 1. Run Tests

```bash
npm run test
```

Ensure all tests pass before deploying.

### 2. Create Production Build

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Bundle and minify code
- Optimize assets
- Generate production-ready files in `dist/` directory

**Expected output:**
```
✓ 1925 modules transformed.
dist/index.html                   0.70 kB │ gzip:   0.44 kB
dist/assets/index-*.css           ~31 kB  │ gzip:   ~6 kB
dist/assets/index-*.js            ~922 kB │ gzip:   ~282 kB
```

### 3. Preview Build Locally

```bash
npm run preview
```

Test the production build at `http://localhost:4173` before deploying.

**Test these features:**
- ✅ Homepage loads correctly
- ✅ Vehicle inventory displays
- ✅ Authentication works
- ✅ Cart and favorites function
- ✅ Checkout flow completes
- ✅ Admin panel (if you have admin user)

## 🚀 Deploying to Firebase Hosting

### Full Deployment

Deploy everything (hosting + rules):

```bash
firebase deploy
```

### Hosting Only

Deploy just the web app:

```bash
firebase deploy --only hosting
```

### Deployment Process

1. **Build** - Firebase CLI will detect your `dist` folder
2. **Upload** - Files are uploaded to Firebase CDN
3. **Deploy** - New version goes live
4. **URL** - Your app will be available at:
   - `https://your-project-id.web.app`
   - `https://your-project-id.firebaseapp.com`

### Deployment Output

```
✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/your-project-id/overview
Hosting URL: https://your-project-id.web.app
```

## 🔒 Post-Deployment Security

### 1. Verify Security Rules

Visit Firebase Console → Firestore Database → Rules:
```
Published: YYYY-MM-DD HH:MM:SS
```

### 2. Test Access Control

- ✅ Non-admin users cannot access `/admin` routes
- ✅ Users can only see their own orders
- ✅ Only admins can create/edit/delete vehicles
- ✅ Users can only modify their own favorites

### 3. Enable Authentication

Firebase Console → Authentication → Sign-in method:
- ✅ Email/Password - Enabled
- ✅ Google - Enabled (with OAuth credentials)

### 4. Firestore Database Setup

Ensure collections are created:
- `users/` - User profiles
- `vehicles/` - Vehicle inventory
- `orders/` - Customer orders
- `inquiries/` - Customer inquiries

### 5. Create Admin User

**Important:** Create your first admin user:

1. Register a user via the app
2. Go to Firebase Console → Firestore Database
3. Find the user document: `users/{userId}`
4. Add field: `role: "admin"`

## 📊 Monitoring & Analytics

### Firebase Console

Monitor your app at: https://console.firebase.google.com

**Key Metrics to Watch:**
- **Hosting** - Bandwidth, requests, storage
- **Authentication** - Active users, sign-in methods
- **Firestore** - Reads, writes, deletes
- **Storage** - Total files, bandwidth

### Performance Monitoring (Optional)

Enable Firebase Performance Monitoring:

```bash
npm install firebase/performance
```

Add to `src/lib/firebase.ts`:
```typescript
import { getPerformance } from 'firebase/performance';
export const perf = getPerformance(app);
```

## 🔄 Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: your-project-id
```

## 🐛 Troubleshooting

### Build Errors

**Issue:** TypeScript errors during build
```bash
# Check for type errors
npm run build
```

**Issue:** Missing environment variables
```bash
# Ensure .env.local is properly configured
cat .env.local
```

### Deployment Errors

**Issue:** `Permission denied`
```bash
# Re-login to Firebase
firebase login --reauth
```

**Issue:** `No project active`
```bash
# Select your project
firebase use your-project-id
```

**Issue:** `Rules deployment failed`
```bash
# Deploy rules separately
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

### Runtime Errors

**Issue:** White screen after deployment
- Check browser console for errors
- Verify environment variables are set
- Check Firebase initialization in `src/lib/firebase.ts`

**Issue:** Authentication not working
- Verify authorized domains in Firebase Console
- Check OAuth credentials for Google sign-in

**Issue:** Firestore permission denied
- Verify security rules are deployed
- Check user authentication state
- Verify admin role is set correctly

## 📝 Environment-Specific Configuration

### Development
```bash
npm run dev
# Uses .env.local
```

### Staging (Optional)
```bash
# Create .env.staging
firebase use staging-project-id
npm run build
firebase deploy --only hosting
```

### Production
```bash
firebase use production-project-id
npm run build
firebase deploy
```

## 🎯 Post-Deployment Tasks

### 1. Seed Production Data

Add sample vehicles via admin panel:
- Login as admin user
- Navigate to `/admin/vehicles/new`
- Add 5-10 sample vehicles

### 2. Test Core Flows

- ✅ User registration and login
- ✅ Browse vehicles
- ✅ Add to cart and favorites
- ✅ Complete checkout
- ✅ Submit inquiry
- ✅ View order history
- ✅ Admin dashboard access
- ✅ Admin CRUD operations

### 3. Configure Custom Domain (Optional)

Firebase Console → Hosting → Add custom domain:
```
carvanaplus.com → your-project-id.web.app
```

Follow Firebase's domain verification process.

### 4. Enable HTTPS

Firebase Hosting automatically provisions SSL certificates for:
- `.web.app` and `.firebaseapp.com` domains
- Custom domains (after verification)

## 📈 Performance Optimization

### Code Splitting

Implement lazy loading for admin routes:

```typescript
// App.tsx
import { lazy, Suspense } from 'react';

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

// Wrap with Suspense
<Suspense fallback={<VehicleGridSkeleton />}>
  <AdminDashboard />
</Suspense>
```

### Image Optimization

Consider using a CDN or Firebase Storage for images:
- Compress images before upload
- Use WebP format when possible
- Implement lazy loading for images

### Bundle Size Reduction

Current bundle: ~922 kB (282 kB gzipped)

**To reduce:**
- Tree-shake unused code
- Lazy load admin routes
- Use dynamic imports for heavy libraries

## 🔐 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env.local` to git
- ✅ Use Firebase environment config for production
- ✅ Rotate API keys regularly

### 2. Security Rules
- ✅ Always test rules before deploying
- ✅ Use Firebase Emulator for local testing
- ✅ Never use `allow read, write: if true;` in production

### 3. Authentication
- ✅ Enforce strong passwords
- ✅ Enable email verification (optional)
- ✅ Set up password reset flow
- ✅ Monitor suspicious activity

### 4. Data Validation
- ✅ Validate all user inputs
- ✅ Use Zod schemas for form validation
- ✅ Sanitize data before storing in Firestore

## 📞 Support & Resources

- **Firebase Documentation:** https://firebase.google.com/docs
- **Firebase Console:** https://console.firebase.google.com
- **Vite Documentation:** https://vitejs.dev
- **React Documentation:** https://react.dev

## ✅ Deployment Checklist

Before going live:

- [ ] All tests passing
- [ ] Production build successful
- [ ] Security rules deployed
- [ ] Environment variables set
- [ ] Firebase services enabled
- [ ] Admin user created
- [ ] Sample data added
- [ ] Core flows tested
- [ ] Error tracking enabled (optional)
- [ ] Performance monitoring enabled (optional)
- [ ] Custom domain configured (optional)
- [ ] Team members added (if applicable)
- [ ] Backup strategy in place

## 🎉 You're Live!

Once deployed, your app is accessible at:
- **Production URL:** `https://your-project-id.web.app`
- **Alternative URL:** `https://your-project-id.firebaseapp.com`

**Congratulations on deploying Carvana Plus!** 🚀

---

**Need help?** Check the Firebase Console logs or open an issue in the repository.


