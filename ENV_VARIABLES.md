# Production Environment Variables Guide

## Overview

Carvana Plus uses environment variables to configure Firebase services. This guide explains how to set up environment variables for different deployment scenarios.

## Environment Files

### `.env.local` (Development)
Used for local development. **Never commit this file to Git.**

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# OpenAI Configuration (Optional - for AI-powered relevance sorting)
VITE_OPENAI_API_KEY=sk-your_openai_api_key_here
```

### `.env.production` (Production)
**Optional:** For production-specific overrides. Git-ignored by default.

## Getting Firebase Config Values

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Click the gear icon ⚙️ → Project settings
4. Scroll down to "Your apps" section
5. Click on your web app (or create one if none exists)
6. Copy the config values from the `firebaseConfig` object

Example Firebase config:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

Map these to environment variables:
```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

## OpenAI Configuration (Optional)

The app supports AI-powered relevance sorting using OpenAI's API. This feature is optional and will fall back to a weighted algorithm if not configured.

### Getting OpenAI API Key:

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-`)

Add to `.env.local`:
```env
VITE_OPENAI_API_KEY=sk-proj-your_api_key_here
```

**Note:** OpenAI API has usage costs. The relevance feature will automatically fall back to the weighted algorithm if:
- No API key is configured
- API calls fail
- Rate limits are exceeded

**Cost Considerations:**
- GPT-3.5-turbo: ~$0.002 per request
- Relevance calculation batches 5 vehicles at a time
- For 20 vehicles: ~$0.008
- Consider caching results to reduce costs

## Environment Variable Naming

Vite requires environment variables to be prefixed with `VITE_` to be exposed to client-side code.

❌ **Wrong:** `FIREBASE_API_KEY`  
✅ **Correct:** `VITE_FIREBASE_API_KEY`

## Using Environment Variables

In your code, access them via `import.meta.env`:

```typescript
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
```

## Deployment Considerations

### Firebase Hosting

Firebase Hosting is a static file host, so environment variables must be embedded at build time.

**Important:** 
- Environment variables are embedded in the production bundle
- Anyone can view them in the browser's network tab or source code
- This is normal and expected for Firebase client SDK
- Firebase Security Rules protect your data, not API keys

### Security Notes

1. **API Keys are public** - Firebase API keys are safe to expose publicly
2. **Security Rules matter** - Your Firestore and Storage rules protect your data
3. **Never expose** - Server-side keys, service accounts, or admin SDK credentials

## Testing Environment Variables

### Check if variables are loaded:

```bash
# In your browser console (after running npm run dev)
console.log(import.meta.env.VITE_FIREBASE_PROJECT_ID);
```

### Common Issues:

**Issue:** `undefined` environment variables
- ✅ Ensure `.env.local` exists in project root
- ✅ Variable names are prefixed with `VITE_`
- ✅ Restart dev server after changing `.env.local`

**Issue:** Firebase initialization fails
- ✅ Check all 6 variables are set correctly
- ✅ No extra spaces or quotes in values
- ✅ Project ID matches Firebase Console

## Multiple Environments

### Development
```bash
# Uses .env.local
npm run dev
```

### Production
```bash
# Uses .env.production (if exists) or .env.local
npm run build
```

### Staging (Optional)

Create `.env.staging`:
```env
VITE_FIREBASE_API_KEY=staging_api_key
VITE_FIREBASE_PROJECT_ID=staging-project-id
# ... other staging variables
```

Build for staging:
```bash
cp .env.staging .env.local
npm run build
```

## CI/CD Integration

### GitHub Actions

Add secrets to GitHub repository:

Settings → Secrets and variables → Actions → New repository secret

Add each variable:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

In your workflow:

```yaml
- name: Create .env.local
  run: |
    echo "VITE_FIREBASE_API_KEY=${{ secrets.VITE_FIREBASE_API_KEY }}" >> .env.local
    echo "VITE_FIREBASE_AUTH_DOMAIN=${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}" >> .env.local
    # ... add other variables
```

## Verification Checklist

Before deploying:

- [ ] All 6 Firebase environment variables are set
- [ ] Variables are prefixed with `VITE_`
- [ ] `.env.local` is in `.gitignore`
- [ ] Dev server can access variables
- [ ] Production build includes variables
- [ ] Firebase console project ID matches
- [ ] Firebase services are enabled

## Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
→ Check `VITE_FIREBASE_API_KEY` is correct

### Error: "Firebase: Error (auth/project-not-found)"
→ Check `VITE_FIREBASE_PROJECT_ID` matches console

### Error: "Cannot find module 'firebase/app'"
→ Run `npm install firebase`

### Variables are `undefined`
→ Restart dev server: `npm run dev`

## Security Best Practices

✅ **Do:**
- Use Firebase Security Rules to protect data
- Validate all user inputs
- Implement proper authentication
- Use role-based access control
- Monitor Firebase Console for suspicious activity

❌ **Don't:**
- Commit `.env.local` to Git
- Share your environment file publicly
- Use admin SDK credentials in frontend code
- Disable Firebase Security Rules
- Ignore Firebase Console security alerts

## Resources

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

---

**Remember:** Firebase client API keys are meant to be public. Your security comes from Firestore Security Rules and Firebase Authentication, not from hiding API keys.


