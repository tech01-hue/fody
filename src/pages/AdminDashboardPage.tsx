import { useState } from 'react';
import { LayoutDashboard, Store, ShoppingBag, Users, FileText, Image, DollarSign, Settings, ChevronRight } from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Statistics', icon: LayoutDashboard },
    { id: 'restaurants', label: 'Restaurants', icon: Store },
    { id: 'orders', label: 'All Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'blog', label: 'Blog Posts', icon: FileText },
    { id: 'hero', label: 'Hero Content', icon: Image },
    { id: 'payments', label: 'Payments', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-gray-900 rounded-2xl shadow-sm p-4 text-white">
            <div className="p-4 border-b border-gray-800 mb-4">
              <h3 className="font-bold text-lg">Super Admin</h3>
              <p className="text-xs text-gray-400">System Management</p>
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
                        ? 'bg-orange-500 text-white' 
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      {tab.label}
                    </div>
                    <ChevronRight size={16} className={activeTab === tab.id ? 'text-white' : 'text-gray-600'} />
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[500px]">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">{activeTab.replace('-', ' ')}</h2>
            
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="text-gray-500 mb-1 text-sm">Total Revenue</div>
                  <div className="text-2xl font-bold text-gray-900">0 DZD</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="text-gray-500 mb-1 text-sm">Active Restaurants</div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="text-gray-500 mb-1 text-sm">Total Orders</div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <div className="text-gray-500 mb-1 text-sm">Total Customers</div>
                  <div className="text-2xl font-bold text-gray-900">0</div>
                </div>
              </div>
            )}
            
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Database Management</h3>
                  <p className="text-gray-500 mb-4 text-sm">Populate the database with sample data for testing.</p>
                  <button 
                    onClick={async () => {
                      const { seedRestaurants } = await import('../services/restaurantService');
                      const success = await seedRestaurants();
                      if (success) alert('Database seeded successfully!');
                      else alert('Failed to seed database.');
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Seed Demo Restaurants
                  </button>
                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && activeTab !== 'settings' && (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Management interface for {activeTab} will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
