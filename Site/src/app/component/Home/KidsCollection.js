'use client';

import { useEffect } from "react";
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getCategories } from "@/redux/action/categoryAction";
import { API_BASE_URL } from "@/redux/baseurl";

export default function KidsCollections() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { categories, loading, error } = useSelector((state) => state.categories);

  // Fetch categories
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  // Filter categories for Kids human category
  const kidsCategories = categories?.filter(
    cat => cat.humanCategory?.name?.toLowerCase() === "kids" && cat.isActive
  ) || [];

  const handleNavigate = (categoryName) => {
    const categorySlug = categoryName.toLowerCase().replace(/\s+/g, "-");
    router.push(`/pages/kids/${categorySlug}`);
  };

  return (
    <div className="w-full bg-gradient-to-b from-purple-200 via-purple-100 to-orange-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Kids Collections</h2>
          <p className="text-gray-700 text-sm">
            Explore our exclusive kids collection
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center text-red-600 py-8">
            Failed to load categories.{" "}
            <button
              onClick={() => dispatch(getCategories())}
              className="underline text-purple-600"
            >
              Retry
            </button>
          </div>
        )}

        {/* Products Grid - 4 items per row */}
        {!loading && !error && kidsCategories.length > 0 && (
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {kidsCategories.slice(0, 4).map((category) => (
                <div
                  key={category.id}
                  onClick={() => handleNavigate(category.name)}
                  className="bg-white rounded-xl border-2 border-purple-600 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
                >
                  {/* Image Container */}
                  <div className="relative h-48 bg-gradient-to-b from-orange-100 to-white p-3 flex items-center justify-center">
                    {category.imageUrl ? (
                       <img
                        src={
                          category.imageUrl?.startsWith("http")
                            ? category.imageUrl
                            : `${API_BASE_URL}${category.imageUrl}`
                        }
                        alt={category.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-full bg-purple-100 flex items-center justify-center rounded-lg">
                        <span className="text-2xl font-semibold text-purple-600">
                          {category.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1 capitalize">
                      {category.name}
                    </h3>
                    <p className="text-gray-700 text-xs">
                      {category.subcategories?.length > 0
                        ? `${category.subcategories.length} Subcategory${
                            category.subcategories.length > 1 ? "ies" : "y"
                          }`
                        : "View Collection"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && kidsCategories.length === 0 && (
          <p className="text-center text-gray-600 mt-8">No kids categories found.</p>
        )}
      </div>
    </div>
  );
}