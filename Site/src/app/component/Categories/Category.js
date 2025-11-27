'use client';

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { API_BASE_URL } from "@/redux/baseurl";

export default function Category({ categoryData, humanCategory }) {
  const router = useRouter();

  const handleSubcategoryClick = (subcategoryItem) => {
    const categorySlug = categoryData.name.toLowerCase().replace(/\s+/g, "-");
    const subcategorySlug = subcategoryItem.name.toLowerCase().replace(/\s+/g, "-");
    router.push(`/pages/${humanCategory.toLowerCase()}/${categorySlug}/${subcategorySlug}`);
  };

  if (!categoryData?.subcategories?.length) {
    return null;
  }

  

  return (
    <div className="w-full bg-[#f9f5ef] py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {categoryData.name || "Categories"}
          </h2>
          <p className="text-gray-600 text-sm">
            {categoryData.description || "Explore our collection"}
          </p>
        </div>

        {/* Subcategories Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categoryData.subcategories.map((item) => {
            
              const imageSrc = item.imageUrl
                ? item.imageUrl.startsWith("http")
                  ? item.imageUrl
                  : `${API_BASE_URL}/uploads/${item.imageUrl}`
                : null;

              return (
                <div
                  key={item.id}
                  onClick={() => handleSubcategoryClick(item)}
                  className="bg-white rounded-xl border-2 border-purple-600 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="h-40 bg-gradient-to-b from-gray-50 to-white p-2 flex items-center justify-center">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = ""; // fallback to blank
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-purple-100 flex items-center justify-center rounded-lg">
                        <span className="text-2xl font-semibold text-purple-600">
                          {item.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <div className="p-3 text-center bg-white">
                    <h3 className="text-base font-bold text-gray-800 mb-1 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-xs">
                      {item.description || "Explore Collection"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
