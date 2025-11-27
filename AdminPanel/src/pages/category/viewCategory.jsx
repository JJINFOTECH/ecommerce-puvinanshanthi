import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCategoryById } from "../../redux/action/categoryAction";

function ViewCategory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const { selectedCategory, loading } = useSelector((state) => state.categories);

  useEffect(() => {
    if (id) {
      dispatch(getCategoryById(id));
    }
  }, [dispatch, id]);

  if (loading || !selectedCategory) {
    return (
      <p className="text-center mt-10 text-gray-500">Loading category details...</p>
    );
  }

  const category = selectedCategory;

  //  Update this to your actual image base path
  const imageBaseUrl = "http://localhost:5000/uploads/";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Category Details</h1>
          <p className="text-sm text-gray-500">View category information</p>
        </div>

        {/* Category Card */}
        <div className="bg-white rounded-lg shadow p-8">
          <div className="space-y-6">
            {/*  Category Image */}
            {category?.imageUrl && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-3">Category Image</h3>
                <img
                  src={`${imageBaseUrl}${category.imageUrl}`}
                  alt={category.name}
                  className="w-48 h-48 object-cover rounded-lg border-2 border-gray-200"
                />
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Category Name</h3>
              <p className="text-base text-gray-900">{category?.name || "—"}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Description</h3>
              <p className="text-base text-gray-900">{category?.description || "—"}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={() => navigate("/categories")}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Back
            </button>
            <button
              onClick={() => navigate(`/addeditcategory/${category.id}`)}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Edit Category
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewCategory;
