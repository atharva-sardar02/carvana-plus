import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit as limitQuery,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Vehicle, Order, Inquiry } from '@/types';

// Collection names
const COLLECTIONS = {
  VEHICLES: 'vehicles',
  USERS: 'users',
  ORDERS: 'orders',
  INQUIRIES: 'inquiries',
} as const;

/**
 * Helper to convert Firestore timestamp to Date
 */
const convertTimestamp = (timestamp: any): Date => {
  if (timestamp?.toDate) {
    return timestamp.toDate();
  }
  return timestamp;
};

// ============= VEHICLES =============

/**
 * Get all vehicles
 */
export const getAllVehicles = async (): Promise<Vehicle[]> => {
  const vehiclesRef = collection(db, COLLECTIONS.VEHICLES);
  const q = query(vehiclesRef, where('status', '==', 'available'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Vehicle;
  });
};

/**
 * Get vehicles with limit
 */
export const getVehicles = async (limit?: number): Promise<Vehicle[]> => {
  const vehiclesRef = collection(db, COLLECTIONS.VEHICLES);
  const constraints: QueryConstraint[] = [
    where('status', '==', 'available'),
    orderBy('createdAt', 'desc')
  ];
  
  if (limit) {
    constraints.push(limitQuery(limit));
  }
  
  const q = query(vehiclesRef, ...constraints);
  const snapshot = await getDocs(q);

  let docs = snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Vehicle;
  });

  return docs;
};

/**
 * Search vehicles by make or model
 */
export const searchVehicles = async (searchQuery: string): Promise<Vehicle[]> => {
  const vehiclesRef = collection(db, COLLECTIONS.VEHICLES);
  const q = query(vehiclesRef, where('status', '==', 'available'));
  const snapshot = await getDocs(q);

  const vehicles = snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Vehicle;
  });

  // Client-side filtering for search
  const lowerQuery = searchQuery.toLowerCase();
  return vehicles.filter(v => 
    v.make.toLowerCase().includes(lowerQuery) ||
    v.model.toLowerCase().includes(lowerQuery) ||
    (v.trim && v.trim.toLowerCase().includes(lowerQuery))
  );
};

/**
 * Get vehicle by ID
 */
export const getVehicleById = async (id: string): Promise<Vehicle | null> => {
  const docRef = doc(db, COLLECTIONS.VEHICLES, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return {
    ...data,
    id: docSnap.id,
    createdAt: convertTimestamp(data.createdAt),
    updatedAt: convertTimestamp(data.updatedAt),
  } as Vehicle;
};

/**
 * Create a new vehicle
 */
export const createVehicle = async (
  vehicleData: Omit<Vehicle, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> => {
  const now = Timestamp.now();
  const vehicleWithTimestamps = {
    ...vehicleData,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await addDoc(collection(db, COLLECTIONS.VEHICLES), vehicleWithTimestamps);
  return docRef.id;
};

/**
 * Update a vehicle
 */
export const updateVehicle = async (
  id: string,
  updates: Partial<Omit<Vehicle, 'id' | 'createdAt'>>
): Promise<void> => {
  const docRef = doc(db, COLLECTIONS.VEHICLES, id);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: Timestamp.now(),
  });
};

/**
 * Delete a vehicle
 */
export const deleteVehicle = async (id: string): Promise<void> => {
  const docRef = doc(db, COLLECTIONS.VEHICLES, id);
  await deleteDoc(docRef);
};

/**
 * Get vehicles by filters
 */
export const getVehiclesByFilters = async (filters: {
  bodyType?: string;
  minPrice?: number;
  maxPrice?: number;
  make?: string;
}): Promise<Vehicle[]> => {
  const vehiclesRef = collection(db, COLLECTIONS.VEHICLES);
  const constraints: QueryConstraint[] = [where('status', '==', 'available')];

  if (filters.bodyType) {
    constraints.push(where('bodyType', '==', filters.bodyType));
  }
  if (filters.minPrice) {
    constraints.push(where('price', '>=', filters.minPrice));
  }
  if (filters.maxPrice) {
    constraints.push(where('price', '<=', filters.maxPrice));
  }
  if (filters.make) {
    constraints.push(where('make', '==', filters.make));
  }

  const q = query(vehiclesRef, ...constraints, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Vehicle;
  });
};

// ============= ORDERS =============

/**
 * Create an order
 */
export const createOrder = async (
  orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> => {
  const now = Timestamp.now();
  const orderWithTimestamps = {
    ...orderData,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await addDoc(collection(db, COLLECTIONS.ORDERS), orderWithTimestamps);
  return docRef.id;
};

/**
 * Get orders by user ID
 */
export const getOrdersByUserId = async (userId: string): Promise<Order[]> => {
  const ordersRef = collection(db, COLLECTIONS.ORDERS);
  const q = query(ordersRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Order;
  });
};

/**
 * Get all orders (admin)
 */
export const getAllOrders = async (): Promise<Order[]> => {
  const ordersRef = collection(db, COLLECTIONS.ORDERS);
  const q = query(ordersRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: convertTimestamp(data.updatedAt),
    } as Order;
  });
};

/**
 * Update order
 */
export const updateOrder = async (
  orderId: string,
  updates: Partial<Omit<Order, 'id' | 'createdAt'>>
): Promise<void> => {
  const orderRef = doc(db, COLLECTIONS.ORDERS, orderId);
  const updateData = {
    ...updates,
    updatedAt: Timestamp.now(),
  };
  await updateDoc(orderRef, updateData);
};

/**
 * Get order by ID
 */
export const getOrderById = async (id: string): Promise<Order | null> => {
  const docRef = doc(db, COLLECTIONS.ORDERS, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) return null;

  const data = docSnap.data();
  return {
    ...data,
    id: docSnap.id,
    createdAt: convertTimestamp(data.createdAt),
    updatedAt: convertTimestamp(data.updatedAt),
  } as Order;
};

// ============= INQUIRIES =============

/**
 * Create an inquiry
 */
export const createInquiry = async (
  inquiryData: Omit<Inquiry, 'id' | 'createdAt'>
): Promise<string> => {
  const now = Timestamp.now();
  const inquiryWithTimestamp = {
    ...inquiryData,
    createdAt: now,
  };

  const docRef = await addDoc(collection(db, COLLECTIONS.INQUIRIES), inquiryWithTimestamp);
  return docRef.id;
};

/**
 * Get all inquiries (admin)
 */
export const getAllInquiries = async (): Promise<Inquiry[]> => {
  const inquiriesRef = collection(db, COLLECTIONS.INQUIRIES);
  const q = query(inquiriesRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
    } as Inquiry;
  });
};

/**
 * Update inquiry
 */
export const updateInquiry = async (
  inquiryId: string,
  updates: Partial<Omit<Inquiry, 'id' | 'createdAt'>>
): Promise<void> => {
  const inquiryRef = doc(db, COLLECTIONS.INQUIRIES, inquiryId);
  await updateDoc(inquiryRef, updates);
};

/**
 * Get inquiries by vehicle ID
 */
export const getInquiriesByVehicleId = async (vehicleId: string): Promise<Inquiry[]> => {
  const inquiriesRef = collection(db, COLLECTIONS.INQUIRIES);
  const q = query(inquiriesRef, where('vehicleId', '==', vehicleId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      ...data,
      id: doc.id,
      createdAt: convertTimestamp(data.createdAt),
    } as Inquiry;
  });
};

// ============= USER FAVORITES =============

/**
 * Add vehicle to user favorites
 */
export const addToFavorites = async (userId: string, vehicleId: string): Promise<void> => {
  const userRef = doc(db, COLLECTIONS.USERS, userId);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const favorites = userSnap.data().favorites || [];
    if (!favorites.includes(vehicleId)) {
      await updateDoc(userRef, {
        favorites: [...favorites, vehicleId],
        updatedAt: Timestamp.now(),
      });
    }
  }
};

/**
 * Remove vehicle from user favorites
 */
export const removeFromFavorites = async (userId: string, vehicleId: string): Promise<void> => {
  const userRef = doc(db, COLLECTIONS.USERS, userId);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const favorites = userSnap.data().favorites || [];
    await updateDoc(userRef, {
      favorites: favorites.filter((id: string) => id !== vehicleId),
      updatedAt: Timestamp.now(),
    });
  }
};

/**
 * Get user's favorite vehicles
 */
export const getFavoriteVehicles = async (userId: string): Promise<Vehicle[]> => {
  const userRef = doc(db, COLLECTIONS.USERS, userId);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) return [];

  const favorites = userSnap.data().favorites || [];
  if (favorites.length === 0) return [];

  // Fetch all favorite vehicles
  const vehiclePromises = favorites.map((vehicleId: string) => getVehicleById(vehicleId));
  const vehicles = await Promise.all(vehiclePromises);

  return vehicles.filter((v): v is Vehicle => v !== null);
};

