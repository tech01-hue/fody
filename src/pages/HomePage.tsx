import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, Star } from 'lucide-react';
import { getRestaurants, Restaurant } from '../services/restaurantService';

export default function HomePage() {
  const [featuredRestaurants, setFeaturedRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      const data = await getRestaurants();
      // Just take the first 6 for the homepage
      setFeaturedRestaurants(data.slice(0, 6));
      setLoading(false);
    };
    fetchRestaurants();
  }, []);
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/food-hero/1920/1080?blur=4" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Delicious Food, <span className="text-orange-500">Delivered Fast</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Order from the best restaurants in Algeria. Fresh, hot, and right to your door.
          </p>
          
          <div className="max-w-3xl mx-auto bg-white rounded-full p-2 flex items-center shadow-xl">
            <div className="flex-1 flex items-center px-4 text-gray-900">
              <MapPin className="text-gray-400 mr-2" size={20} />
              <input 
                type="text" 
                placeholder="Enter your delivery address..." 
                className="w-full bg-transparent border-none focus:ring-0 text-gray-900 placeholder-gray-500"
              />
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center gap-2">
              <Search size={20} />
              <span className="hidden sm:inline">Find Food</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Featured Restaurants</h2>
              <p className="text-gray-500 mt-2">The most popular spots right now</p>
            </div>
            <Link to="/restaurants" className="text-orange-500 font-medium hover:text-orange-600 transition-colors">
              View All &rarr;
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
          ) : featuredRestaurants.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No restaurants found. Admin can seed the database from the Admin Dashboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredRestaurants.map((restaurant) => (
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
      </section>
    </div>
  );
}
