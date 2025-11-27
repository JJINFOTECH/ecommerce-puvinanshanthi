"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Footer from "@/app/layouts/Footer";
import Navbar from "@/app/layouts/Navbar";
import CategoryList from "@/app/component/Categories/CategoryList";
import Category from "@/app/component/Categories/Category";
import { getCategories } from "@/redux/action/categoryAction";
import { API_BASE_URL } from "@/redux/baseurl";

export default function CategoryPage() {
  const { category } = useParams();
  const dispatch = useDispatch();

  const { categories, loading: categoryLoading, error: categoryError } = useSelector(
    (state) => state.categories
  );

  const [humanCategoryData, setHumanCategoryData] = useState(null);
  const [categoriesInHuman, setCategoriesInHuman] = useState([]);

  // Fetch all categories on mount
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  // Find human category and its categories based on URL param
  useEffect(() => {
    if (categories && categories.length > 0 && category) {
      // Filter categories by human category name
      const filteredCategories = categories.filter(
        (cat) => cat.humanCategory?.name?.toLowerCase() === category.toLowerCase()
      );

      if (filteredCategories.length > 0) {
        // Set human category data from the first category's humanCategory
        const humanCategory = filteredCategories[0].humanCategory;
        setHumanCategoryData({
          id: humanCategory.id,
          name: humanCategory.name,
          description: humanCategory.description || "",
          imageUrl: humanCategory.imageUrl || "",
        });

        setCategoriesInHuman(filteredCategories);
      }
    }
  }, [categories, category]);

  // Loading state
  if (categoryLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading categories...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Error state
  if (categoryError) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20">
          <p className="text-xl text-red-600">{categoryError}</p>
          <button
            onClick={() => dispatch(getCategories())}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // Category not found
  if (!humanCategoryData || categoriesInHuman.length === 0) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20 text-xl text-gray-800">
          No categories found for {category}
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* Banner */}
      <div className="w-full relative overflow-hidden">
        {humanCategoryData.imageUrl ? (
          <img
            src={
              humanCategoryData.imageUrl?.startsWith("http")
                ? humanCategoryData.imageUrl
                : `${API_BASE_URL}/uploads/category/${humanCategoryData.imageUrl}`
            }
            alt={humanCategoryData.name}
            className="w-full h-[300px] object-cover"
          />

        ) : (
          <div className="w-full h-[300px] bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <h1 className="text-4xl font-bold text-white">{humanCategoryData.name}</h1>
          </div>
        )}
      </div>

      {/* Display all categories under this human category */}
      {categoriesInHuman.map((cat) => (
        <div key={cat.id}>
          {/* Category Cards Section */}
          {cat.subcategories && cat.subcategories.length > 0 && (
            <Category categoryData={cat} humanCategory={category} />
          )}

          {/* Category List with Products */}
          <CategoryList categoryData={cat} humanCategory={category} />
        </div>
      ))}

      <Footer />
    </>
  );
}