import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Calendar, Upload, ChevronDown } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  addBanner,
  updateBanner,
  getBannerById,
  getBanners,
} from "../../redux/action/bannerAction";
import { getCategories } from "../../redux/action/categoryAction";
import { getOffers } from "../../redux/action/offerAction";
import { clearSelectedBanner } from "../../redux/slice/bannerSlice";
import toast from "react-hot-toast";

export default function AddEditBannerPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const bannerId = searchParams.get("id");

  const { loading, selectedBanner } = useSelector((state) => state.banners);
  const { categories } = useSelector((state) => state.categories || {});
  const { offerList } = useSelector((state) => state.offers);

  const [formData, setFormData] = useState({
    title: "",
    offer: "",
    category: "",
    websiteUrl: "",
    startDate: "",
    endDate: "",
    description: "",
    image: "",
    isAllTime: true,
  });

  const startDateRef = useRef(null);
  const endDateRef = useRef(null);

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getOffers());
  }, [dispatch]);

  useEffect(() => {
    if (bannerId) {
      dispatch(getBannerById(bannerId));
    } else {
      dispatch(clearSelectedBanner());
      setFormData({
        title: "",
        offer: "",
        category: "",
        websiteUrl: "",
        startDate: "",
        endDate: "",
        description: "",
        image: "",
        isAllTime: true,
      });
    }
  }, [dispatch, bannerId]);

  useEffect(() => {
    if (selectedBanner && bannerId) {
      const bannerData = selectedBanner.data || selectedBanner;

      setFormData({
        title: bannerData.title || "",
        offer: bannerData.offer || "",
        category: bannerData.category || "",
        websiteUrl: bannerData.websiteUrl || "",
        startDate: bannerData.startDate && !bannerData.isAllTime
          ? new Date(bannerData.startDate).toISOString().split("T")[0]
          : "",
        endDate: bannerData.endDate && !bannerData.isAllTime
          ? new Date(bannerData.endDate).toISOString().split("T")[0]
          : "",
        description: bannerData.description || "",
        image: bannerData.imageUrl || bannerData.image || "",
        isAllTime: bannerData.isAllTime || false,
      });
    }
  }, [selectedBanner, bannerId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAllTimeToggle = () => {
    setFormData((prev) => ({
      ...prev,
      isAllTime: !prev.isAllTime,
      // Clear dates when switching to isAllTime
      startDate: !prev.isAllTime ? "" : prev.startDate,
      endDate: !prev.isAllTime ? "" : prev.endDate,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData((prev) => ({ ...prev, image: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (
      !formData.title ||
      !formData.offer ||
      !formData.category ||
      !formData.websiteUrl ||
      !formData.description ||
      !formData.image
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    // Only validate dates if not all-time
    if (!formData.isAllTime && (!formData.startDate || !formData.endDate)) {
      toast.error("Please select start and end dates!");
      return;
    }

    const payload = {
      title: formData.title.trim(),
      offer: formData.offer.trim(),
      category: formData.category,
      websiteUrl: formData.websiteUrl.trim(),
      description: formData.description.trim(),
      imageUrl: formData.image,
      isAllTime: formData.isAllTime,
    };

    // Only include dates if isAllTime is false
    // When isAllTime is true, backend will handle setting startDate to current date and endDate to null
    if (!formData.isAllTime) {
      payload.startDate = formData.startDate;
      payload.endDate = formData.endDate;
    }

    try {
      if (bannerId) {
        const res = await dispatch(
          updateBanner({ id: bannerId, updatedData: payload })
        );
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("Banner updated successfully!");
          await dispatch(
            getBanners({
              page: 1,
              limit: 10,
              sortBy: "createdAt",
              sortOrder: "desc",
            })
          );
          navigate("/banners");
        } else {
          toast.error("Failed to update banner.");
        }
      } else {
        const res = await dispatch(addBanner(payload));
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("Banner added successfully!");
          await dispatch(
            getBanners({
              page: 1,
              limit: 10,
              sortBy: "createdAt",
              sortOrder: "desc",
            })
          );
          navigate("/banners");
        } else {
          toast.error("Failed to add banner.");
        }
      }
    } catch (error) {
      console.error("Error saving banner:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Banners & Offers
          </h1>
          <p className="text-sm text-gray-500">
            Manage promotional banners and offers
          </p>
        </div>

        {/* Loading State */}
        {loading && bannerId ? (
          <div className="bg-white rounded-lg shadow p-6 max-w-4xl mx-auto text-center">
            <p className="text-gray-500">Loading banner data...</p>
          </div>
        ) : (
          /* Form */
          <div className="bg-white rounded-lg shadow p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 gap-6">
              {/* Banner Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Banner Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter Banner Title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                  >
                    <option value="">Category Type</option>
                    {categories?.length > 0 ? (
                      categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))
                    ) : (
                      <option disabled>No categories found</option>
                    )}
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

              {/* Offer Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Offer
                </label>
                <div className="relative">
                  <select
                    name="offer"
                    value={formData.offer}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                  >
                    <option value="">Enter Offer</option>
                    {offerList?.length > 0 ? (
                      offerList.map((offer) => (
                        <option key={offer.id} value={offer.title}>
                          {offer.title}
                        </option>
                      ))
                    ) : (
                      <option disabled>No offers found</option>
                    )}
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

              {/* All-Time Toggle */}
              <div className="flex items-center justify-end">
                <label className="flex items-center cursor-pointer">
                  <span className="mr-3 text-sm font-medium text-gray-700">
                    Alltime
                  </span>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={formData.isAllTime}
                      onChange={handleAllTimeToggle}
                      className="sr-only"
                    />
                    <div
                      className={`block w-14 h-8 rounded-full transition ${
                        formData.isAllTime ? "bg-purple-600" : "bg-gray-300"
                      }`}
                    ></div>
                    <div
                      className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition transform ${
                        formData.isAllTime ? "translate-x-6" : ""
                      }`}
                    ></div>
                  </div>
                </label>
              </div>

              {/* Start Date - Disabled if All-Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                  {formData.isAllTime && (
                    <span className="text-xs text-gray-500 ml-2">
                      (Auto-set to creation date)
                    </span>
                  )}
                </label>
                <input
                  ref={startDateRef}
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  disabled={formData.isAllTime}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm ${
                    formData.isAllTime
                      ? "bg-gray-100 cursor-not-allowed"
                      : ""
                  }`}
                />
              </div>

              {/* End Date - Disabled if All-Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                  {formData.isAllTime && (
                    <span className="text-xs text-gray-500 ml-2">
                      (Can be updated later)
                    </span>
                  )}
                </label>
                <input
                  ref={endDateRef}
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  disabled={formData.isAllTime}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm ${
                    formData.isAllTime
                      ? "bg-gray-100 cursor-not-allowed"
                      : ""
                  }`}
                />
              </div>

              {/* Website URL */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website URL
                </label>
                <input
                  type="text"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  placeholder="Enter Website Link (e.g., /products/featured)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter Description"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm resize-none"
                />
              </div>

              {/* Image Upload */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image Upload
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition">
                  <Upload className="w-8 h-8 text-purple-600 mb-3 mx-auto" />
                  <p className="text-sm text-gray-600 mb-1">
                    Drag & Drop or{" "}
                    <label className="text-purple-600 cursor-pointer hover:underline">
                      choose file
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>{" "}
                    to upload
                  </p>
                  <p className="text-xs text-gray-400">
                    Recommended size: 1920x400, Max: 5MB
                  </p>
                  {formData.image && (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="mt-4 mx-auto max-h-48 rounded-lg shadow-sm"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => navigate("/banners")}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={handleSave}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}