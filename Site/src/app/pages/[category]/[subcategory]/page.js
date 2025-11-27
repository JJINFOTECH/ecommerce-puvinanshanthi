"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Star, Menu } from "lucide-react";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import FilterSidebar from "@/app/layouts/FilterBar";
import { getCategories } from "@/redux/action/categoryAction";
import { getProducts } from "@/redux/action/productAction";
import { API_BASE_URL } from "@/redux/baseurl";

export default function SubcategoryPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const humanCategory = params.category;
  const categorySlug = params.subcategory;

  const [filters, setFilters] = useState({
    colors: [],
    sizes: [],
    priceRange: [0, 10000],
    sortBy: "featured",
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [allCategoryProducts, setAllCategoryProducts] = useState([]);

  const { categories, loading: categoryLoading } = useSelector(
    (state) => state.categories
  );
  const { productList, loading: productLoading } = useSelector(
    (state) => state.products
  );

  // ✅ Fetch all data initially
  useEffect(() => {
    dispatch(getCategories());
    dispatch(getProducts());
  }, [dispatch]);

  // ✅ Find matching category
  useEffect(() => {
    if (categories?.length && humanCategory && categorySlug) {
      const foundCategory = categories.find((cat) => {
        const matchesHumanCategory =
          cat.humanCategory?.name?.toLowerCase() ===
          humanCategory.toLowerCase();
        const matchesCategorySlug =
          cat.name?.toLowerCase().replace(/\s+/g, "-") ===
          categorySlug.toLowerCase();
        return matchesHumanCategory && matchesCategorySlug;
      });

      if (foundCategory) setCategoryInfo(foundCategory);
    }
  }, [categories, humanCategory, categorySlug]);

  // ✅ Filter all products belonging to this category/subcategories
  useEffect(() => {
    if (!categoryInfo || !productList?.length) {
      setAllCategoryProducts([]);
      return;
    }

    const subcategoryIds = categoryInfo.subcategories?.map((sub) => sub.id) || [];
    const products = productList.filter((product) =>
      subcategoryIds.includes(product.subcategoryId)
    );

    setAllCategoryProducts(products);
  }, [productList, categoryInfo]);

  // ✅ Apply all filters (color, size, price, sort)
  useEffect(() => {
    if (!allCategoryProducts.length) {
      setFilteredProducts([]);
      return;
    }

    let filtered = [...allCategoryProducts];

    // ✅ Color filter
    if (filters.colors.length > 0) {
      filtered = filtered.filter((product) =>
        product.variants?.some((variant) =>
          filters.colors.some(
            (selectedColor) =>
              variant.color?.name?.toLowerCase() === selectedColor.toLowerCase()
          )
        )
      );
    }

    // ✅ Size filter
    if (filters.sizes.length > 0) {
      filtered = filtered.filter((product) =>
        product.variants?.some((variant) =>
          filters.sizes.some(
            (selectedSize) =>
              variant.size?.name?.toLowerCase() === selectedSize.toLowerCase()
          )
        )
      );
    }

    // ✅ Price range filter
    filtered = filtered.filter((product) => {
      const price = parseFloat(product.basePrice) || 0;
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // ✅ Sorting
    if (filters.sortBy === "price-low") {
      filtered.sort(
        (a, b) => parseFloat(a.basePrice || 0) - parseFloat(b.basePrice || 0)
      );
    } else if (filters.sortBy === "price-high") {
      filtered.sort(
        (a, b) => parseFloat(b.basePrice || 0) - parseFloat(a.basePrice || 0)
      );
    } else if (filters.sortBy === "name") {
      filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (filters.sortBy === "featured") {
      // Optional: default sort (can stay as original order)
      filtered = [...filtered];
    }

    setFilteredProducts(filtered);
  }, [allCategoryProducts, filters]);

  const handleProductClick = (product) => {
    router.push(
      `/pages/${humanCategory.toLowerCase()}/${categorySlug.toLowerCase()}/${product.id}`
    );
  };

  const resetFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      priceRange: [0, 10000],
      sortBy: "featured",
    });
    setMobileFilterOpen(false);
  };

  const applyFilters = () => setMobileFilterOpen(false);

  // ✅ Loading and not found states
  if (categoryLoading || productLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!categoryInfo) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">Category not found</p>
          <p className="text-sm text-gray-500 mt-2">
            Looking for: {humanCategory} / {categorySlug}
          </p>
          <button
            onClick={() => router.push(`/pages/${humanCategory}`)}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Back to {humanCategory}
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // ✅ MAIN RETURN
  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <div className="hidden md:block w-80 bg-white shadow-lg">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            products={allCategoryProducts}
            onApply={applyFilters}
            onClear={resetFilters}
          />
        </div>

        {/* Mobile filter toggle */}
        <div className="md:hidden fixed top-26 right-4 z-50">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="p-2 bg-purple-600 text-white rounded-md shadow-md"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile filter drawer */}
        <div
          className={`fixed inset-x-0 top-0 z-40 bg-white shadow-lg transform transition-transform duration-300 ${mobileFilterOpen ? "translate-y-0" : "-translate-y-full"
            } md:hidden`}
        >
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-purple-700">Filters</h2>
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="text-gray-500 font-bold text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="max-h-[80vh] overflow-y-auto p-4">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              products={allCategoryProducts}
            />
          </div>

          <div className="flex justify-between border-t p-3 bg-white shadow-md">
            <button
              onClick={resetFilters}
              className="w-1/2 mr-2 py-2 text-purple-600 border border-purple-600 rounded-lg font-medium"
            >
              Clear
            </button>
            <button
              onClick={applyFilters}
              className="w-1/2 ml-2 py-2 bg-purple-600 text-white rounded-lg font-medium"
            >
              Apply
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col items-center text-center">
              <h1 className="text-3xl font-bold text-purple-700">
                {categoryInfo.name}
              </h1>
              <p className="text-sm text-gray-600 mt-1 capitalize">
                {humanCategory}'s Collection
              </p>
              <p className="text-purple-600 mt-2">
                {filteredProducts.length} products
              </p>
            </div>
          </div>

          {/* ✅ Show subcategories */}
          {categoryInfo.subcategories?.length > 0 && (
            <div className="bg-white border-b">
              <div className="max-w-7xl mx-auto px-4 py-8">
                <h2 className="text-2xl font-semibold text-purple-700 text-center mb-6">
                  Explore Subcategories
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {categoryInfo.subcategories.map((sub) => (
                    <div
                      key={sub.id}
                      onClick={() => {
                        const subcategorySlug = sub.name
                          .toLowerCase()
                          .replace(/\s+/g, "-");
                        router.push(`/pages/${humanCategory}/${subcategorySlug}`);
                      }}
                      className="cursor-pointer bg-gradient-to-b from-purple-50 to-white rounded-2xl border-2 border-purple-200 hover:border-purple-500 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover:scale-105"
                    >
                      <div className="relative h-48 w-full bg-gray-100">
                        <img
                          src={
                            sub.imageUrl
                              ? sub.imageUrl.startsWith("http") || sub.imageUrl.startsWith("/uploads")
                                ? `${API_BASE_URL}${sub.imageUrl}`
                                : `${API_BASE_URL}/uploads/subcategories/${sub.imageUrl}`
                              : "/no-image.jpg"
                          }
                          alt={sub.name}
                          className="w-full h-full object-cover rounded-t-2xl"
                        />
                      </div>
                      <div className="p-4 text-center">
                        <h3 className="text-lg font-bold text-gray-800">
                          {sub.name}
                        </h3>
                        <p className="text-sm text-purple-600 mt-1">
                          View Products →
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ✅ Products */}
          <div className="max-w-7xl mx-auto px-4 pb-8 pt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="bg-white rounded-2xl border-2 border-purple-600 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
                >
                  <div className="relative h-64 bg-gradient-to-b from-orange-100 to-white p-4">
                    <img
                      src={
                        product.imageUrls?.[0]
                          ? product.imageUrls[0].startsWith("http") ||
                            product.imageUrls[0].startsWith("/uploads")
                            ? `${API_BASE_URL}${product.imageUrls[0]}`
                            : `${API_BASE_URL}/uploads/products/${product.imageUrls[0]}`
                          : product.thumbnail
                            ? product.thumbnail.startsWith("http") ||
                              product.thumbnail.startsWith("/uploads")
                              ? `${API_BASE_URL}${product.thumbnail}`
                              : `${API_BASE_URL}/uploads/products/${product.thumbnail}`
                            : "/no-image.png"
                      }
                      alt={product.name || "No image available"}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="flex justify-center items-center gap-1 mb-2">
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
                    <p className="text-xl font-bold text-purple-600">
                      ₹{product.basePrice || "0"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg">
                  No products found
                  {filters.colors.length > 0 ||
                  filters.sizes.length > 0 ||
                  filters.priceRange[0] !== 0 ||
                  filters.priceRange[1] !== 10000
                    ? " matching your filters"
                    : " in this category"}
                </p>
                {(filters.colors.length > 0 ||
                  filters.sizes.length > 0 ||
                  filters.priceRange[0] !== 0 ||
                  filters.priceRange[1] !== 10000) && (
                  <button
                    onClick={resetFilters}
                    className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
