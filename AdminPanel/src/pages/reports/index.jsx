import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Smile } from "lucide-react";

export default function ReportsAnalytics() {
  const [currentMonth, setCurrentMonth] = useState("March 2023");

  const categoryData = [
    { name: "Silk Sarees", value: 2.8, color: "bg-blue-600", max: 30 },
    { name: "Cotton Fabrics", value: 29, color: "bg-orange-500", max: 60 },
    { name: "Designer Materials", value: 38, color: "bg-yellow-500", max: 80 },
    { name: "Embroidered", value: 24, color: "bg-yellow-400", max: 90 },
  ];

  const orderData = [
    { day: "M", value: 70, color: "bg-purple-600" },
    { day: "T", value: 85, color: "bg-purple-600" },
    { day: "W", value: 45, color: "bg-purple-600" },
    { day: "T", value: 60, color: "bg-purple-600" },
    { day: "F", value: 95, color: "bg-orange-500" },
    { day: "S", value: 80, color: "bg-purple-600" },
    { day: "S", value: 88, color: "bg-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Reports & Analytics
        </h1>
        <p className="text-sm text-gray-500">
          View sales performance and insights
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Sales */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Total Sales
          </h3>
          <p className="text-2xl font-bold text-gray-900">₹4,68,000</p>
          <p className="text-xs text-gray-500 mt-2">Last 14 days</p>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Total Orders
          </h3>
          <p className="text-2xl font-bold text-gray-900">403</p>
          <p className="text-xs text-gray-500 mt-2">Last 14 days</p>
        </div>

        {/* Average Order Value */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Average Order Value
          </h3>
          <p className="text-2xl font-bold text-gray-900">₹11,610</p>
          <p className="text-xs text-gray-500 mt-2">Per order</p>
        </div>

        {/* Growth Rate */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            Growth Rate
          </h3>
          <p className="text-2xl font-bold text-green-600">+18.9%</p>
          <p className="text-xs text-gray-500 mt-2">Items unavailable</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Sales Performance Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Sales Performance
          </h3>

          {/* Improved Wave Chart */}
          <div className="relative h-56 mb-6 bg-gradient-to-br from-purple-50 to-white rounded-lg p-4">
            <svg
              className="w-full h-full"
              viewBox="0 0 500 200"
              preserveAspectRatio="none"
            >
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#e5e7eb" strokeWidth="1" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#e5e7eb" strokeWidth="1" />
              
              {/* Wave Path with smooth curves */}
              <path
                d="M 0,80 
                   C 40,40 60,30 100,45
                   C 140,60 160,75 200,65
                   C 240,55 260,80 300,95
                   C 340,110 360,120 400,95
                   C 440,70 460,50 500,60"
                fill="none"
                stroke="#9333ea"
                strokeWidth="3"
                strokeLinecap="round"
              />
              
              {/* Gradient Fill under curve */}
              <path
                d="M 0,80 
                   C 40,40 60,30 100,45
                   C 140,60 160,75 200,65
                   C 240,55 260,80 300,95
                   C 340,110 360,120 400,95
                   C 440,70 460,50 500,60
                   L 500,200 L 0,200 Z"
                fill="url(#waveGradient)"
              />
              
              {/* Dots on peaks */}
              <circle cx="100" cy="45" r="4" fill="#9333ea" />
              <circle cx="200" cy="65" r="4" fill="#9333ea" />
              <circle cx="300" cy="95" r="4" fill="#9333ea" />
              <circle cx="400" cy="95" r="4" fill="#9333ea" />
              
              <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#9333ea" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#9333ea" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#9333ea" stopOpacity="0.05" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Label */}
            <div className="absolute top-6 right-6 bg-white px-3 py-1 rounded-md shadow-sm border border-gray-200">
              <p className="text-xs text-gray-600">$680 Low sales in May</p>
            </div>
            
            {/* X-axis labels */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-between px-4 text-xs text-gray-500">
              <span>Jan</span>
              <span>Mar</span>
              <span>May</span>
              <span>Jul</span>
            </div>
          </div>

          {/* Performance Text */}
          <div className="flex items-start gap-3">
            <span className="text-4xl font-bold text-gray-900">30%</span>
            <p className="text-sm text-gray-600 leading-relaxed pt-2">
              Your sales performance is 30% better compared to last month
            </p>
          </div>
        </div>

        {/* Order Overview Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Order Overview
              </h3>
              <p className="text-xs text-gray-500">Apr 16 - Apr 22</p>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between h-52 mb-4 px-2">
            {orderData.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full flex items-end justify-center" style={{ height: '180px' }}>
                  <div
                    className={`${item.color} rounded-t-lg transition-all duration-300 hover:opacity-80`}
                    style={{ 
                      height: `${item.value}%`,
                      width: '32px'
                    }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600 font-medium">{item.day}</span>
              </div>
            ))}
          </div>

          {/* Status Message */}
          <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-100">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Smile className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">
                You are doing great!
              </p>
              <p className="text-xs text-gray-600">
                You ranked better than 60% of sellers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Performance Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance Donut */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">
              Category Performance
            </h3>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              <span className="text-sm text-gray-600 font-medium">{currentMonth}</span>
              <button className="p-1 hover:bg-gray-100 rounded">
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Donut Chart */}
          <div className="flex items-center justify-center mb-8">
            <div className="relative w-52 h-52">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                {/* Blue segment - Silk Sarees */}
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="16"
                  strokeDasharray="22 198"
                  strokeLinecap="round"
                />
                {/* Orange segment - Cotton Fabrics */}
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="16"
                  strokeDasharray="88 132"
                  strokeDashoffset="-22"
                  strokeLinecap="round"
                />
                {/* Yellow segment - Designer Materials */}
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="16"
                  strokeDasharray="55 165"
                  strokeDashoffset="-110"
                  strokeLinecap="round"
                />
                {/* Light Yellow segment - Embroidered */}
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="16"
                  strokeDasharray="55 165"
                  strokeDashoffset="-165"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <div>
                <p className="text-xs text-gray-600">Silk Sarees</p>
                <p className="text-sm font-semibold text-gray-900">2.3K</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <div>
                <p className="text-xs text-gray-600">Cotton Fabrics</p>
                <p className="text-sm font-semibold text-gray-900">10.2K</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div>
                <p className="text-xs text-gray-600">Designer Materials</p>
                <p className="text-sm font-semibold text-gray-900">5.5K</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div>
                <p className="text-xs text-gray-600">Embroidered</p>
                <p className="text-sm font-semibold text-gray-900">53K</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Category Breakdown
          </h3>

          <div className="space-y-6">
            {categoryData.map((category, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                  <span className="text-xs text-gray-500">Max {category.max}</span>
                </div>
                <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-visible">
                  <div
                    className={`absolute top-0 left-0 h-2 ${category.color} rounded-full transition-all duration-300`}
                    style={{ width: `${(category.value / category.max) * 100}%` }}
                  ></div>
                  <div
                    className="absolute top-1/2 w-4 h-4 bg-white rounded-full shadow-md border-4 transition-all duration-300"
                    style={{
                      left: `${(category.value / category.max) * 100}%`,
                      transform: `translate(-50%, -50%)`,
                      borderColor: category.color === 'bg-blue-600' ? '#3b82f6' :
                                   category.color === 'bg-orange-500' ? '#f97316' :
                                   category.color === 'bg-yellow-500' ? '#eab308' : '#facc15'
                    }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <div
                    className="text-xs font-medium text-gray-700"
                    style={{ marginLeft: `${Math.max(0, (category.value / category.max) * 100 - 5)}%` }}
                  >
                    {category.value}K
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}