import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSubcategoryById } from "../../redux/action/subcategoryAction";

function ViewSubcategory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const { selectedSubcategory, loading } = useSelector((state) => state.subcategories);

  useEffect(() => {
    if (id) {
      dispatch(getSubcategoryById(id));
    }
  }, [dispatch, id]);

  if (loading || !selectedSubcategory) {
    return (
      <p className="text-center mt-10 text-gray-500">Loading subcategory details...</p>
    );
  }

  const subcategory = selectedSubcategory;

 
  const imageBaseUrl = "http://localhost:5000/uploads/";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Subcategory Details</h1>
          <p className="text-sm text-gray-500">View subcategory information</p>
        </div>

        {/* Subcategory Card */}
        <div className="bg-white rounded-lg shadow p-8">
          <div className="space-y-6">
            {/* ✅ Subcategory Image */}
            {subcategory?.imageUrl && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-3">Subcategory Image</h3>
                <img
                  src={`${imageBaseUrl}${subcategory.imageUrl}`}
                  alt={subcategory.name}
                  className="w-48 h-48 object-cover rounded-lg border-2 border-gray-200"
                />
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Subcategory Name</h3>
              <p className="text-base text-gray-900">{subcategory?.name || "—"}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Category</h3>
              <p className="text-base text-gray-900">{subcategory?.category?.name || "—"}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Description</h3>
              <p className="text-base text-gray-900">{subcategory?.description || "—"}</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={() => navigate("/subcategories")}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Back
            </button>
            <button
              onClick={() => navigate(`/addeditsubcategory/${subcategory.id}`)}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Edit Subcategory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewSubcategory;
