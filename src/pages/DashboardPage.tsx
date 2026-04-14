import { useState } from 'react';
import { auth } from '../lib/firebase';
import { ShoppingBag, MapPin, Heart, User, Gift, CreditCard, LayoutDashboard, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const user = auth.currentUser;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'referrals', label: 'Referrals', icon: Gift },
    { id: 'credits', label: 'Credits', icon: CreditCard },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-3 p-4 border-b border-gray-100 mb-4">
              <img 
                src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'Customer'}&background=F97316&color=fff`} 
                alt="Profile" 
                className="w-12 h-12 rounded-full" 
              />
              <div className="overflow-hidden">
                <h3 className="font-bold text-gray-900 truncate">{user?.displayName || 'Customer'}</h3>
                <p className="text-xs text-gray-500 truncate">{user?.email || 'Not logged in'}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-orange-50 text-orange-600' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      {tab.label}
                    </div>
                    <ChevronRight size={16} className={activeTab === tab.id ? 'text-orange-500' : 'text-gray-400'} />
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[500px]">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">{activeTab.replace('-', ' ')}</h2>
            
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                  <div className="text-orange-500 mb-2"><ShoppingBag size={24} /></div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-600">Total Orders</div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <div className="text-blue-500 mb-2"><CreditCard size={24} /></div>
                  <div className="text-2xl font-bold text-gray-900">0 DZD</div>
                  <div className="text-sm text-gray-600">Credit Balance</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                  <div className="text-green-500 mb-2"><Gift size={24} /></div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-600">Referrals</div>
                </div>
              </div>
            )}

            {activeTab !== 'overview' && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <p className="mt-4">No data available for {activeTab} yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
