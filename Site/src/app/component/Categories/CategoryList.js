import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { getProducts } from "@/redux/action/productAction";
import { API_BASE_URL } from "@/redux/baseurl";

export default function CategoryList({ categoryData, humanCategory }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const { productList, loading } = useSelector((state) => state.products);
  const [subcategoriesWithProducts, setSubcategoriesWithProducts] = useState([]);


  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);


  useEffect(() => {
    if (productList && categoryData.subcategories) {
      const mapped = categoryData.subcategories.map((subcategory) => {
        const products = productList.filter(
          (product) => product.subcategoryId === subcategory.id
        );
        return {
          ...subcategory,
          products: products,
        };
      });
      setSubcategoriesWithProducts(mapped);
    }
  }, [productList, categoryData.subcategories]);

  const handleProductClick = (subcategory, productId) => {
    const categorySlug = categoryData.name.toLowerCase().replace(/\s+/g, "-");
    const subcategorySlug = subcategory.name.toLowerCase().replace(/\s+/g, "-");

    router.push(
      `/pages/${humanCategory.toLowerCase()}/${categorySlug}/${subcategorySlug}/${productId}`
    );
  };

  const renderProducts = (productsList, subcategory) => {
    if (!productsList || productsList.length === 0) {
      return (
        <div className="col-span-full text-center py-8 text-gray-500">
          No products available in this category yet
        </div>
      );
    }

    return productsList.slice(0, 8).map((product) => (
      <div
        key={product.id}
        onClick={() => handleProductClick(subcategory, product.id)}
        className="bg-white rounded-2xl border-2 border-purple-600 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
      >
        {/* Image Container */}
        <div className="relative h-56 bg-gradient-to-b from-orange-100 to-white p-3">
          <img
            src={
              product.imageUrls?.[0]
                ? `${API_BASE_URL}/uploads/${product.imageUrls[0]}`
                : product.thumbnail
                  ? `${API_BASE_URL}/uploads/${product.thumbnail}`
                  : ""
            }

          />
        </div>

        {/* Product Info */}
        <div className="p-4 text-center">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex justify-center items-center gap-1 mb-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < (product.rating || 0)
                    ? "fill-yellow-500 text-yellow-500"
                    : "text-gray-300"
                  }`}
              />
            ))}
          </div>

          {/* Price */}
          <p className="text-xl font-bold text-purple-600">
            ₹{product.basePrice || "0"}
          </p>
        </div>
      </div>
    ));
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-b from-purple-100 via-purple-50 to-orange-50">
        <div className="max-w-7xl mx-auto py-12 px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-purple-100 via-purple-50 to-orange-50">
      {/* Header Section */}
      <div className="bg-purple-300 py-6 px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {categoryData.name}
        </h1>
        <p className="text-gray-700 text-sm">
          {categoryData.description || ""}
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-12 px-4">
        {/* Render all sections dynamically */}
        {subcategoriesWithProducts.map((subcategory, index) => (
          <div key={subcategory.id} className={index > 0 ? "mt-16" : "mb-16"}>
            <h2 className="text-4xl font-bold text-gray-800 text-center mb-10">
              {subcategory.name}
            </h2>

            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {renderProducts(subcategory.products, subcategory)}
              </div>

              {/* Navigation Arrows */}
              {subcategory.products && subcategory.products.length > 0 && (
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
              )}
            </div>
          </div>
        ))}

        {subcategoriesWithProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              No subcategories found for this category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}