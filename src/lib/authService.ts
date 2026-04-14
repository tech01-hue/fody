import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { User } from 'firebase/auth';

export const syncUserProfile = async (user: User) => {
  if (!user) return;
  
  const userRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      await setDoc(userRef, {
        email: user.email || '',
        full_name: user.displayName || '',
        phone: user.phoneNumber || '',
        role: 'customer',
        is_active: true,
        created_at: new Date().toISOString()
      });
      console.log('User profile created in Firestore');
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
  }
};
