import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Upload } from "lucide-react";
import toast from "react-hot-toast"; 
import {
  getSubcategoryById,
  createSubcategory,
  updateSubcategory,
} from "../../redux/action/subcategoryAction";
import { getCategories } from "../../redux/action/categoryAction";

function AddEditSubcategory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const { selectedSubcategory, loading } = useSelector(
    (state) => state.subcategories
  );
  const { categories } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    description: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    if (isEdit && id) {
      dispatch(getSubcategoryById(id));
    }
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && selectedSubcategory) {
      setFormData({
        name: selectedSubcategory.name || "",
        categoryId: selectedSubcategory.category?.id || "",
        description: selectedSubcategory.description || "",
        image: null,
      });
      if (selectedSubcategory.image) {
        setImagePreview(
          `${import.meta.env.VITE_IMAGE_URL || "http://localhost:5000/uploads/"}${
            selectedSubcategory.image
          }`
        );
      }
    }
  }, [isEdit, selectedSubcategory]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("categoryId", formData.categoryId);
      submitData.append("description", formData.description);
      if (formData.image) {
        submitData.append("image", formData.image);
      }

      if (isEdit) {
        await dispatch(
          updateSubcategory({ id, subcategoryData: submitData })
        ).unwrap();
        toast.success("Subcategory updated successfully!");
      } else {
        await dispatch(createSubcategory(submitData)).unwrap();
        toast.success("Subcategory created successfully!");
      }

      navigate("/subcategories");
    } catch (error) {
      toast.error(`Failed to ${isEdit ? "update" : "create"} subcategory.`);
    }
  };

  if (loading && isEdit) {
    return (
      <p className="text-center mt-10 text-gray-500">
        Loading subcategory details...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            {isEdit ? "Edit Subcategory" : "Add Subcategory"}
          </h1>
          <p className="text-sm text-gray-500">
            Manage subcategory information
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  required
                  value={formData.categoryId}
                  onChange={(e) =>
                    setFormData({ ...formData, categoryId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subcategory Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subcategory Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter subcategory name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows="4"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter subcategory description"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image Upload
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <input
                    type="file"
                    id="subcategory-image-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <label
                    htmlFor="subcategory-image-upload"
                    className="cursor-pointer"
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="mx-auto max-h-48 rounded"
                      />
                    ) : (
                      <>
                        <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                          <Upload className="w-6 h-6 text-purple-600" />
                        </div>
                        <p className="text-sm text-gray-600">
                          Drag & Drop or{" "}
                          <span className="text-purple-600 font-medium">
                            choose file
                          </span>{" "}
                          to upload
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Supported formats: .png .jpg .jpeg
                        </p>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => navigate("/subcategories")}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                {isEdit ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddEditSubcategory;
