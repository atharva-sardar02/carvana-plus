import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, Timestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import type { User } from '@/types';

// Google OAuth provider
const googleProvider = new GoogleAuthProvider();

/**
 * Sign up with email and password
 */
export const signUpWithEmail = async (
  email: string,
  password: string,
  displayName?: string
): Promise<FirebaseUser> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update profile with display name
    if (displayName) {
      await updateProfile(user, { displayName });
    }

    // Create user document in Firestore
    try {
      await createUserDocument(user.uid, {
        email,
        displayName: displayName || null,
        role: 'customer',
      });
    } catch (firestoreError) {
      console.error('Failed to create user document in Firestore:', firestoreError);
      // User auth account created but Firestore doc failed
      // You can still use the app, but some features may not work
    }

    return user;
  } catch (error) {
    console.error('Sign up error:', error);
    throw error;
  }
};

/**
 * Sign in with email and password
 */
export const signInWithEmail = async (
  email: string,
  password: string
): Promise<FirebaseUser> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

/**
 * Sign in with Google
 */
export const signInWithGoogle = async (): Promise<FirebaseUser> => {
  try {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const user = userCredential.user;

    // Check if user document exists, if not create it
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await createUserDocument(user.uid, {
          email: user.email!,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: 'customer',
        });
        console.log('User document created successfully in Firestore');
      } else {
        console.log('User document already exists in Firestore');
      }
    } catch (firestoreError) {
      console.error('Failed to create/check user document in Firestore:', firestoreError);
      // Continue anyway - user can still authenticate
    }

    return user;
  } catch (error) {
    console.error('Google sign in error:', error);
    throw error;
  }
};

/**
 * Sign out
 */
export const signOut = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

/**
 * Send password reset email
 */
export const resetPassword = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

/**
 * Create user document in Firestore
 */
const createUserDocument = async (
  uid: string,
  data: {
    email: string;
    displayName?: string | null;
    photoURL?: string | null;
    role: 'customer' | 'admin';
  }
): Promise<void> => {
  const now = Timestamp.now();
  
  // Only include defined fields (Firestore doesn't accept undefined)
  const userDoc: any = {
    uid,
    email: data.email,
    role: data.role,
    favorites: [],
    createdAt: now,
    updatedAt: now,
  };

  // Only add optional fields if they have values
  if (data.displayName !== undefined && data.displayName !== null) {
    userDoc.displayName = data.displayName;
  }
  
  if (data.photoURL !== undefined && data.photoURL !== null) {
    userDoc.photoURL = data.photoURL;
  }

  await setDoc(doc(db, 'users', uid), userDoc);
  console.log('✅ User document created in Firestore:', uid);
};

/**
 * Check if user is admin
 */
export const checkIsAdmin = async (uid: string): Promise<boolean> => {
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (!userDoc.exists()) return false;
  
  const userData = userDoc.data();
  return userData?.role === 'admin';
};

/**
 * Get user document from Firestore
 */
export const getUserDocument = async (uid: string): Promise<User | null> => {
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (!userDoc.exists()) return null;

  const data = userDoc.data();
  return {
    ...data,
    createdAt: data.createdAt.toDate(),
    updatedAt: data.updatedAt.toDate(),
  } as User;
};

