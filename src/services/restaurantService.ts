import { collection, getDocs, doc, writeBatch, query, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface Restaurant {
  id?: string;
  owner_id: string;
  name: string;
  slug: string;
  banner_url: string;
  logo_url: string;
  whatsapp_number: string;
  cuisine_type: string;
  rating: number;
  delivery_time: string;
  delivery_fee: number;
  min_order: number;
  is_active: boolean;
}

export interface MenuCategory {
  id?: string;
  restaurant_id: string;
  name: string;
  display_order: number;
}

export interface MenuItem {
  id?: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  is_available: boolean;
  preparation_time: number;
}

export const getRestaurants = async (): Promise<Restaurant[]> => {
  try {
    const snapshot = await getDocs(collection(db, 'restaurants'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Restaurant));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'restaurants');
    return [];
  }
};

export const getRestaurantBySlug = async (slug: string): Promise<Restaurant | null> => {
  try {
    const q = query(collection(db, 'restaurants'), where('slug', '==', slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Restaurant;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'restaurants');
    return null;
  }
};

export const getMenuCategories = async (restaurantId: string): Promise<MenuCategory[]> => {
  try {
    const snapshot = await getDocs(collection(db, `restaurants/${restaurantId}/categories`));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MenuCategory)).sort((a, b) => a.display_order - b.display_order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `restaurants/${restaurantId}/categories`);
    return [];
  }
};

export const getMenuItems = async (restaurantId: string): Promise<MenuItem[]> => {
  try {
    const snapshot = await getDocs(collection(db, `restaurants/${restaurantId}/items`));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MenuItem));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `restaurants/${restaurantId}/items`);
    return [];
  }
};

const dummyRestaurants: Restaurant[] = [
  {
    owner_id: 'admin_seeded',
    name: 'Casbah Delights',
    slug: 'casbah-delights',
    banner_url: 'https://picsum.photos/seed/casbah/800/400',
    logo_url: 'https://picsum.photos/seed/casbah-logo/200/200',
    whatsapp_number: '+213555000001',
    cuisine_type: 'Traditional Algerian',
    rating: 4.8,
    delivery_time: '30-45 min',
    delivery_fee: 250,
    min_order: 1000,
    is_active: true
  },
  {
    owner_id: 'admin_seeded',
    name: 'Burger Station DZ',
    slug: 'burger-station-dz',
    banner_url: 'https://picsum.photos/seed/burger/800/400',
    logo_url: 'https://picsum.photos/seed/burger-logo/200/200',
    whatsapp_number: '+213555000002',
    cuisine_type: 'Fast Food',
    rating: 4.5,
    delivery_time: '20-30 min',
    delivery_fee: 200,
    min_order: 800,
    is_active: true
  }
];

export const seedRestaurants = async () => {
  try {
    const batch = writeBatch(db);
    
    dummyRestaurants.forEach((restaurant, index) => {
      const restaurantId = `demo-restaurant-${index + 1}`;
      const ref = doc(db, 'restaurants', restaurantId);
      batch.set(ref, restaurant);

      // Add Categories
      const cat1Ref = doc(db, `restaurants/${restaurantId}/categories`, 'cat-1');
      batch.set(cat1Ref, { restaurant_id: restaurantId, name: 'Popular', display_order: 1 });
      
      const cat2Ref = doc(db, `restaurants/${restaurantId}/categories`, 'cat-2');
      batch.set(cat2Ref, { restaurant_id: restaurantId, name: 'Mains', display_order: 2 });

      // Add Items
      const item1Ref = doc(db, `restaurants/${restaurantId}/items`, 'item-1');
      batch.set(item1Ref, {
        restaurant_id: restaurantId,
        category_id: 'cat-1',
        name: 'Signature Dish',
        description: 'Our most popular and delicious signature dish made with fresh ingredients.',
        price: 850,
        image_url: `https://picsum.photos/seed/item1-${index}/400/300`,
        is_available: true,
        preparation_time: 15
      });

      const item2Ref = doc(db, `restaurants/${restaurantId}/items`, 'item-2');
      batch.set(item2Ref, {
        restaurant_id: restaurantId,
        category_id: 'cat-2',
        name: 'Classic Meal',
        description: 'A hearty classic meal that satisfies your hunger.',
        price: 1200,
        image_url: `https://picsum.photos/seed/item2-${index}/400/300`,
        is_available: true,
        preparation_time: 20
      });
      
      const item3Ref = doc(db, `restaurants/${restaurantId}/items`, 'item-3');
      batch.set(item3Ref, {
        restaurant_id: restaurantId,
        category_id: 'cat-1',
        name: 'Quick Bite',
        description: 'Perfect for a quick snack on the go.',
        price: 450,
        image_url: `https://picsum.photos/seed/item3-${index}/400/300`,
        is_available: true,
        preparation_time: 10
      });
    });

    await batch.commit();
    console.log('Successfully seeded restaurants and menus');
    return true;
  } catch (error) {
    console.error('Error seeding restaurants:', error);
    return false;
  }
};
