'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCategories } from "@/redux/action/categoryAction";
import { API_BASE_URL } from "@/redux/baseurl";



export default function BestSeller() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { categories, loading, error } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  const handleNavigate = (category) => {
    const humanCategoryName = category.humanCategory?.name?.toLowerCase() || "";
    const categorySlug = category.name.toLowerCase().replace(/\s+/g, "-");

    if (humanCategoryName) {
      router.push(`/pages/${humanCategoryName}/${categorySlug}`);
    }
  };

  const bestSellers = categories?.filter((cat) => cat.isActive)?.slice(0, 4) || [];

  return (
    <div className="w-full bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Best Sellers</h2>
          <p className="text-gray-600 text-sm">
            Explore our most loved categories and find what suits you best.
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

        {/* Product Grid */}
        {!loading && !error && bestSellers.length > 0 && (
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {bestSellers.map((category) => (
                <div
                  key={category.id}
                  onClick={() => handleNavigate(category)}
                  className="bg-white rounded-xl border-2 border-purple-600 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
                >
                  {/* Image Container */}
                  <div className="relative h-48 bg-gradient-to-b from-orange-50 to-white p-3 flex items-center justify-center">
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
                        <span className="text-lg font-semibold text-purple-600">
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
                      {category.humanCategory?.name || "Category"} •{" "}
                      {category.subcategories?.length > 0
                        ? `${category.subcategories.length} items`
                        : "View Collection"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && bestSellers.length === 0 && (
          <p className="text-center text-gray-600 mt-8">No categories found.</p>
        )}
      </div>
    </div>
  );
}
