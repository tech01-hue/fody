import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, MapPin, Plus } from 'lucide-react';
import { 
  getRestaurantBySlug, 
  getMenuCategories, 
  getMenuItems, 
  Restaurant, 
  MenuCategory, 
  MenuItem 
} from '../services/restaurantService';
import { useCartStore } from '../store/cartStore';

export default function RestaurantDetailPage() {
  const { slug } = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      
      const restData = await getRestaurantBySlug(slug);
      if (restData && restData.id) {
        setRestaurant(restData);
        
        const [catsData, itemsData] = await Promise.all([
          getMenuCategories(restData.id),
          getMenuItems(restData.id)
        ]);
        
        setCategories(catsData);
        setItems(itemsData);
      }
      setLoading(false);
    };
    
    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant not found</h2>
        <p className="text-gray-500">The restaurant you are looking for does not exist.</p>
      </div>
    );
  }

  // Group items by category
  const itemsByCategory = categories.map(category => ({
    ...category,
    items: items.filter(item => item.category_id === category.id)
  })).filter(cat => cat.items.length > 0);

  return (
    <div>
      {/* Restaurant Header */}
      <div className="relative h-64 md:h-80 bg-gray-900">
        <img 
          src={restaurant.banner_url} 
          alt={restaurant.name} 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
            <img 
              src={restaurant.logo_url} 
              alt={`${restaurant.name} logo`} 
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white shadow-lg bg-white"
              referrerPolicy="no-referrer"
            />
            <div className="text-white flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{restaurant.name}</h1>
              <p className="text-gray-300 mb-4">{restaurant.cuisine_type}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <Clock size={16} />
                  <span>{restaurant.delivery_time}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <MapPin size={16} />
                  <span>{restaurant.delivery_fee} DZD delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Categories Sidebar (Sticky) */}
          <div className="w-full md:w-64 shrink-0">
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-bold text-gray-900 mb-4 px-2">Menu</h3>
              <nav className="space-y-1">
                {itemsByCategory.map((category) => (
                  <a 
                    key={category.id} 
                    href={`#category-${category.id}`}
                    className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium"
                  >
                    {category.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 space-y-12">
            {itemsByCategory.length === 0 ? (
              <div className="text-center py-20 text-gray-500 bg-white rounded-2xl border border-gray-100">
                <p>No menu items available for this restaurant.</p>
              </div>
            ) : (
              itemsByCategory.map((category) => (
                <div key={category.id} id={`category-${category.id}`} className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.name}</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {category.items.map((item) => (
                      <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col sm:flex-row">
                        <div className="sm:w-40 h-40 shrink-0">
                          <img 
                            src={item.image_url} 
                            alt={item.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="font-bold text-gray-900">{item.name}</h3>
                              <span className="font-bold text-orange-600 whitespace-nowrap ml-2">{item.price} DZD</span>
                            </div>
                            <p className="text-sm text-gray-500 line-clamp-2 mb-4">{item.description}</p>
                          </div>
                          <div className="flex justify-end">
                            <button 
                              onClick={() => addItem({
                                id: item.id!,
                                name: item.name,
                                price: item.price,
                                restaurant_id: restaurant.id!,
                                restaurant_name: restaurant.name,
                                image_url: item.image_url
                              })}
                              disabled={!item.is_available}
                              className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                                item.is_available 
                                  ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' 
                                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              <Plus size={18} />
                              <span>{item.is_available ? 'Add' : 'Sold Out'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
