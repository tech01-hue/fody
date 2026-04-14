import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { getRestaurants, Restaurant } from '../services/restaurantService';

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      const data = await getRestaurants();
      setRestaurants(data);
      setLoading(false);
    };
    fetchRestaurants();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">All Restaurants</h1>
      
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      ) : restaurants.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p>No restaurants found. Admin can seed the database from the Admin Dashboard.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <Link to={`/restaurant/${restaurant.slug}`} key={restaurant.id} className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={restaurant.banner_url} 
                  alt={restaurant.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-lg text-sm font-bold flex items-center gap-1 shadow-sm">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span>{restaurant.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <img src={restaurant.logo_url} alt={`${restaurant.name} logo`} className="w-10 h-10 rounded-full border border-gray-100" referrerPolicy="no-referrer" />
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                    {restaurant.name}
                  </h3>
                </div>
                <p className="text-gray-500 text-sm mb-4">{restaurant.cuisine_type}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-gray-400" />
                    <span>{restaurant.delivery_time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                    <span>{restaurant.delivery_fee} DZD delivery</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
