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
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Update profile with display name
  if (displayName) {
    await updateProfile(user, { displayName });
  }

  // Create user document in Firestore
  await createUserDocument(user.uid, {
    email,
    displayName: displayName || null,
    role: 'customer',
  });

  return user;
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
  const userCredential = await signInWithPopup(auth, googleProvider);
  const user = userCredential.user;

  // Check if user document exists, if not create it
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  if (!userDoc.exists()) {
    await createUserDocument(user.uid, {
      email: user.email!,
      displayName: user.displayName,
      photoURL: user.photoURL,
      role: 'customer',
    });
  }

  return user;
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
  const userDoc: Omit<User, 'createdAt' | 'updatedAt'> & {
    createdAt: Timestamp;
    updatedAt: Timestamp;
  } = {
    uid,
    email: data.email,
    displayName: data.displayName || undefined,
    photoURL: data.photoURL || undefined,
    role: data.role,
    favorites: [],
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(doc(db, 'users', uid), userDoc);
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

