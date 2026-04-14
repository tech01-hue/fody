import { Outlet, Link } from 'react-router-dom';
import { ShoppingBag, Menu, User, LogIn, LogOut } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { useState, useEffect } from 'react';
import { syncUserProfile } from '../../lib/authService';
import { useCartStore } from '../../store/cartStore';

export default function MainLayout() {
  const [user, setUser] = useState(auth.currentUser);
  const totalItems = useCartStore((state) => state.totalItems());

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      setUser(u);
      if (u) {
        await syncUserProfile(u);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('Login cancelled by user');
      } else {
        console.error("Login failed", error);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <ShoppingBag size={24} />
                </div>
                <span className="font-bold text-xl tracking-tight text-orange-600">Food Delivery DZ</span>
              </Link>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link to="/restaurants" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Restaurants</Link>
              <Link to="/blog" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Blog</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
                <ShoppingBag size={24} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-2 text-sm">
                    <Link to="/dashboard" className="text-gray-600 hover:text-orange-500 transition-colors">Customer</Link>
                    <span className="text-gray-300">|</span>
                    <Link to="/restaurant/dashboard" className="text-gray-600 hover:text-orange-500 transition-colors">Restaurant</Link>
                    <span className="text-gray-300">|</span>
                    <Link to="/admin" className="text-gray-600 hover:text-orange-500 transition-colors">Admin</Link>
                  </div>
                  <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors ml-2">
                    <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || 'User'}&background=F97316&color=fff`} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-200" />
                    <span className="hidden lg:block font-medium">{user.displayName}</span>
                  </Link>
                  <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition-colors">
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleLogin}
                  className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <LogIn size={18} />
                  <span className="hidden md:block">Sign In</span>
                </button>
              )}
              
              <button className="md:hidden p-2 text-gray-600">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 text-white p-2 rounded-lg">
                <ShoppingBag size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight">Food Delivery DZ</span>
            </div>
            <p className="text-gray-400 text-sm">
              The best food delivery platform in Algeria. Fast, reliable, and delicious.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/restaurants" className="hover:text-orange-500 transition-colors">All Restaurants</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/terms" className="hover:text-orange-500 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>support@fooddelivery.dz</li>
              <li>+213 555 00 00 00</li>
              <li>Algiers, Algeria</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Food Delivery DZ. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
