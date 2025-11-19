# Firebase Setup Guide

This guide will help you set up Firebase for the Carvana Clone project.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `carvana-clone` (or your preferred name)
4. Disable Google Analytics (optional for this project)
5. Click "Create project"

## Step 2: Set Up Firebase Authentication

1. In Firebase Console, go to **Build** > **Authentication**
2. Click "Get started"
3. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle "Enable"
   - Click "Save"
4. Enable **Google** authentication:
   - Click on "Google"
   - Toggle "Enable"
   - Add support email
   - Click "Save"

## Step 3: Set Up Cloud Firestore

1. In Firebase Console, go to **Build** > **Firestore Database**
2. Click "Create database"
3. Select "Start in **test mode**" (we'll deploy security rules later)
4. Choose a location (select closest to your users, e.g., `us-central`)
5. Click "Enable"

## Step 4: Set Up Firebase Storage

1. In Firebase Console, go to **Build** > **Storage**
2. Click "Get started"
3. Start in **test mode** (we'll deploy security rules later)
4. Choose same location as Firestore
5. Click "Done"

## Step 5: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>` to add a web app
4. Register app with nickname: "Carvana Clone Web"
5. Don't enable Firebase Hosting yet (click "Continue to console")
6. Copy the `firebaseConfig` object

## Step 6: Configure Environment Variables

1. In your project root, create `.env.local` file:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edit `.env.local` and paste your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=AIzaSy...
   VITE_FIREBASE_AUTH_DOMAIN=carvana-clone.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=carvana-clone
   VITE_FIREBASE_STORAGE_BUCKET=carvana-clone.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abc123
   ```

## Step 7: Install Firebase CLI

```bash
npm install -g firebase-tools
```

## Step 8: Login to Firebase

```bash
firebase login
```

## Step 9: Initialize Firebase in Project

```bash
firebase init
```

Select:
- **Firestore**: Configure security rules and indexes files
- **Storage**: Configure security rules
- **Hosting**: Configure files for Firebase Hosting

Configuration:
- Firestore rules file: `firestore.rules` (already created)
- Firestore indexes file: `firestore.indexes.json` (use default)
- Storage rules file: `storage.rules` (already created)
- Public directory: `dist`
- Configure as single-page app: **Yes**
- Set up automatic builds: **No**
- Overwrite files: **No** (keep our existing files)

## Step 10: Deploy Security Rules

```bash
# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage
```

## Step 11: Create Admin User

After you sign up your first user:

1. Go to Firestore Database in Firebase Console
2. Navigate to `users` collection
3. Find your user document (by UID)
4. Edit the document
5. Change `role` field from `"customer"` to `"admin"`
6. Save

## Step 12: Verify Setup

1. Start the development server:
   ```bash
   npm run dev
   ```

2. The app should now connect to Firebase without errors

3. Try signing up a new user to test authentication

## Step 13: Seed Database (Optional)

To add sample vehicle data:

1. Create a temporary script or use Firebase Console
2. Use the data from `src/data/seedVehicles.ts`
3. Add documents to the `vehicles` collection

Or use the Firebase Console:
1. Go to Firestore Database
2. Start collection: `vehicles`
3. Add documents manually using the sample data

## Troubleshooting

### Issue: "Firebase: Error (auth/operation-not-allowed)"
**Solution:** Make sure you enabled Email/Password authentication in Firebase Console

### Issue: "Missing or insufficient permissions"
**Solution:** Deploy Firestore security rules: `firebase deploy --only firestore:rules`

### Issue: Environment variables not loading
**Solution:** 
- Make sure `.env.local` exists and is not in `.gitignore`
- Restart development server after changing env variables
- Check that all variables start with `VITE_`

### Issue: Cannot connect to Firebase
**Solution:** 
- Verify your Firebase configuration in `.env.local`
- Check Firebase project is active in Firebase Console
- Ensure billing is enabled if using Blaze plan features

## Next Steps

After Firebase is set up:
- ✅ Test authentication (sign up, sign in, sign out)
- ✅ Deploy security rules
- ✅ Create admin user
- ✅ Add sample vehicle data
- ✅ Test Firestore operations
- ✅ Test Firebase Storage uploads

## Firebase Pricing

This project uses **Firebase Spark Plan (Free tier)**:
- Firestore: 50K reads/day, 20K writes/day
- Storage: 5GB, 1GB downloads/day
- Authentication: Unlimited
- Hosting: 10GB storage, 360MB/day

For production use, consider upgrading to Blaze plan (pay-as-you-go).

## Security Best Practices

1. **Never commit `.env.local`** - it's gitignored for security
2. **Deploy security rules** - protect your data
3. **Use Firebase emulators** for local development
4. **Monitor usage** in Firebase Console
5. **Set up billing alerts** if using Blaze plan

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Storage](https://firebase.google.com/docs/storage)

