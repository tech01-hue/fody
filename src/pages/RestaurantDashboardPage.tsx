import { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Menu as MenuIcon, User, CreditCard, ChevronRight, Clock, CheckCircle } from 'lucide-react';

export default function RestaurantDashboardPage() {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'Live Orders', icon: ShoppingBag },
    { id: 'menu', label: 'Menu Management', icon: MenuIcon },
    { id: 'profile', label: 'Restaurant Profile', icon: User },
    { id: 'payments', label: 'Payment Settings', icon: CreditCard },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="p-4 border-b border-gray-100 mb-4">
              <h3 className="font-bold text-gray-900">My Restaurant</h3>
              <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> Accepting Orders
              </p>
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

        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[500px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 capitalize">{activeTab.replace('-', ' ')}</h2>
              {activeTab === 'orders' && (
                <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
                  <Clock size={16} className="animate-pulse text-orange-500" />
                  Auto-refreshing
                </div>
              )}
            </div>
            
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600">0</div>
                    <div className="text-xs text-orange-800 uppercase font-bold tracking-wider mt-1">Pending</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">0</div>
                    <div className="text-xs text-blue-800 uppercase font-bold tracking-wider mt-1">Preparing</div>
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">0</div>
                    <div className="text-xs text-green-800 uppercase font-bold tracking-wider mt-1">Ready</div>
                  </div>
                </div>
                
                <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
                  <CheckCircle size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No active orders</h3>
                  <p className="text-gray-500">Waiting for new orders to arrive...</p>
                </div>
              </div>
            )}
            
            {activeTab !== 'orders' && (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Interface for {activeTab} will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
