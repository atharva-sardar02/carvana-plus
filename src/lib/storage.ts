import { ref, uploadBytes, getDownloadURL, deleteObject, listAll } from 'firebase/storage';
import { storage } from './firebase';

/**
 * Upload vehicle images to Firebase Storage
 */
export const uploadVehicleImages = async (
  vehicleId: string,
  files: File[]
): Promise<string[]> => {
  const uploadPromises = files.map(async (file, index) => {
    const fileName = `${Date.now()}_${index}_${file.name}`;
    const storageRef = ref(storage, `vehicles/${vehicleId}/${fileName}`);
    
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    
    return downloadURL;
  });

  return Promise.all(uploadPromises);
};

/**
 * Upload a single vehicle image
 */
export const uploadVehicleImage = async (
  vehicleId: string,
  file: File
): Promise<string> => {
  const fileName = `${Date.now()}_${file.name}`;
  const storageRef = ref(storage, `vehicles/${vehicleId}/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  
  return downloadURL;
};

/**
 * Delete vehicle images from Firebase Storage
 */
export const deleteVehicleImages = async (vehicleId: string): Promise<void> => {
  const folderRef = ref(storage, `vehicles/${vehicleId}`);
  
  try {
    const listResult = await listAll(folderRef);
    const deletePromises = listResult.items.map((itemRef) => deleteObject(itemRef));
    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error deleting vehicle images:', error);
    // Don't throw error if folder doesn't exist
  }
};

/**
 * Delete a single image by URL
 */
export const deleteImageByUrl = async (imageUrl: string): Promise<void> => {
  try {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
  } catch (error) {
    console.error('Error deleting image:', error);
  }
};

/**
 * Upload user profile image
 */
export const uploadProfileImage = async (userId: string, file: File): Promise<string> => {
  const fileName = `${Date.now()}_${file.name}`;
  const storageRef = ref(storage, `users/${userId}/${fileName}`);
  
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  
  return downloadURL;
};

