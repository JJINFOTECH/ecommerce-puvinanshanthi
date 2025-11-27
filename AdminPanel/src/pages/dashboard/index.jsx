import React from 'react';
import { ShoppingCart, DollarSign, Package, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { 
      label: 'Total Orders', 
      value: '2500', 
      growth: '+36% vs Last Month', 
      icon: ShoppingCart,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    { 
      label: 'Total Revenue', 
      value: '₹25,00,000', 
      growth: '+36% vs Last Month', 
      icon: DollarSign,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    { 
      label: 'Total Product', 
      value: '2500', 
      growth: '+35% vs Last Month', 
      icon: Package,
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    { 
      label: 'Top Category', 
      value: '2500', 
      growth: '+35% vs Last Month', 
      icon: TrendingUp,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
  ];

  const recentOrders = [
    { id: '#ORD-2451', name: 'Rajesh Kumar', date: '14 Jan 2025', amount: '₹8,450', status: 'Delivered' },
    { id: '#ORD-2451', name: 'Rajesh Kumar', date: '14 Jan 2025', amount: '₹8,450', status: 'Delivered' },
    { id: '#ORD-2451', name: 'Rajesh Kumar', date: '14 Jan 2025', amount: '₹8,450', status: 'Delivered' },
    { id: '#ORD-2451', name: 'Rajesh Kumar', date: '14 Jan 2025', amount: '₹8,450', status: 'Delivered' },
    { id: '#ORD-2451', name: 'Rajesh Kumar', date: '14 Jan 2025', amount: '₹8,450', status: 'Delivered' },
  ];

  const bestSelling = [
    { category: 'Silk Sarees', turnover: '₹4,25,000', increase: '245 sales' },
    { category: 'Silk Sarees', turnover: '₹4,25,000', increase: '245 sales' },
  ];

  const lowStock = [
    { category: 'Silk Sarees', color: 'red', inventory: '20 units', stock: 2 },
    { category: 'Silk Sarees', color: 'red', inventory: '20 units', stock: 2 },
  ];

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
              <div className="flex items-start justify-between mb-3 md:mb-4">
                <div className="flex-1">
                  <p className="text-xs md:text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-xl md:text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.iconBg} p-2 md:p-3 rounded-lg`}>
                  <Icon className={`w-5 h-5 md:w-6 md:h-6 ${stat.iconColor}`} />
                </div>
              </div>
              <p className="text-xs text-green-600 font-medium">{stat.growth}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
        {/* Sales Performance */}
        <div className="lg:col-span-2 bg-white rounded-xl p-4 md:p-6 shadow-sm">
          <h3 className="text-base md:text-lg font-bold mb-4 md:mb-6">Sales Performance</h3>
          <div className="relative h-48 md:h-64 mb-4">
            <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid meet">
              {/* Grid lines */}
              <line x1="0" y1="50" x2="600" y2="50" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="0" y1="100" x2="600" y2="100" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="0" y1="150" x2="600" y2="150" stroke="#e5e7eb" strokeWidth="1" />
              
              {/* Wave curve */}
              <path
                d="M 0 100 Q 75 60 150 80 T 300 70 Q 375 65 450 90 T 600 100"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              
              {/* Gradient fill */}
              <path
                d="M 0 100 Q 75 60 150 80 T 300 70 Q 375 65 450 90 T 600 100 L 600 200 L 0 200 Z"
                fill="url(#salesGradient)"
              />
              
              {/* Highlight dot */}
              <circle cx="300" cy="70" r="5" fill="#8b5cf6" />
              
              {/* Label box */}
              <rect x="240" y="35" width="120" height="25" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="4" />
              <text x="300" y="51" textAnchor="middle" className="text-xs" fill="#666" fontSize="11">
                $680 Low sales in May
              </text>
              
              {/* Purple highlight box */}
              <rect x="480" y="60" width="100" height="80" fill="#f3e8ff" opacity="0.4" rx="8" />
              
              <defs>
                <linearGradient id="salesGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 text-xs text-gray-500">
              <span>Jan</span>
              <span>Mar</span>
              <span>May</span>
              <span>Jul</span>
            </div>
          </div>
          <div className="text-center mt-4 md:mt-8">
            <span className="text-3xl md:text-4xl font-bold">30%</span>
            <p className="text-xs md:text-sm text-gray-500 mt-2">
              Your sales performance is 30% better compare to last month
            </p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-bold">Recent Orders</h3>
            <button className="text-xs md:text-sm text-purple-600 hover:text-purple-700 font-medium">
              View All
            </button>
          </div>
          <p className="text-xs text-gray-500 mb-4">Latest customer orders</p>
          <div className="space-y-3 md:space-y-4">
            {recentOrders.map((order, index) => (
              <div key={index} className="border-b border-gray-100 pb-3 last:border-0">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="text-xs md:text-sm font-medium text-gray-900">{order.id}</p>
                    <p className="text-xs text-purple-600">{order.name}</p>
                  </div>
                  <p className="text-xs md:text-sm font-bold text-gray-900">{order.amount}</p>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">{order.date}</p>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Best Selling Category */}
        <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-bold">Best selling category</h3>
            <button className="text-xs md:text-sm text-purple-600 hover:text-purple-700 font-medium">
              See All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs md:text-sm text-gray-500 border-b">
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Turn Over</th>
                  <th className="pb-3 font-medium">Increase By</th>
                </tr>
              </thead>
              <tbody>
                {bestSelling.map((item, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-3 md:py-4 text-xs md:text-sm text-gray-900">{item.category}</td>
                    <td className="py-3 md:py-4 text-xs md:text-sm text-gray-900">{item.turnover}</td>
                    <td className="py-3 md:py-4 text-xs md:text-sm text-green-600 font-medium">
                      {item.increase}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <h3 className="text-base md:text-lg font-bold">Low Stock</h3>
            <button className="text-xs md:text-sm text-purple-600 hover:text-purple-700 font-medium">
              See All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs md:text-sm text-gray-500 border-b">
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Color</th>
                  <th className="pb-3 font-medium">Inventory</th>
                  <th className="pb-3 font-medium">Stock</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map((item, index) => (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-3 md:py-4 text-xs md:text-sm text-gray-900">{item.category}</td>
                    <td className="py-3 md:py-4 text-xs md:text-sm text-gray-900">{item.color}</td>
                    <td className="py-3 md:py-4 text-xs md:text-sm text-gray-900">{item.inventory}</td>
                    <td className="py-3 md:py-4 text-xs md:text-sm text-red-600 font-medium">
                      {item.stock}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}