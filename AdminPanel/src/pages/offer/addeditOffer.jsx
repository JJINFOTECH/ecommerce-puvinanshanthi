import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Upload, ChevronDown } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  addOffer,
  updateOffer,
  getOfferById,
  getOffers,
} from "../../redux/action/offerAction";
import { clearSelectedOffer } from "../../redux/slice/offerSlice";
import { getCategories } from "../../redux/action/categoryAction";
import { getCustomers } from "../../redux/action/customerAction";
import toast from "react-hot-toast";

export default function AddEditOfferPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const offerId = searchParams.get("id");

  const { loading, selectedOffer } = useSelector((state) => state.offers);
  const { categories, loading: categoryLoading } = useSelector(
    (state) => state.categories
  );
  const { customerList, loading: customerLoading } = useSelector(
    (state) => state.customers
  );

  const [formData, setFormData] = useState({
    title: "",
    offerType: "",
    category: "",
    customerId: "",
    targetType: "Customer",
    quantity: "",
    quantityOffer: "",
    target: "Men",
    promoCode: "",
    startDate: "",
    endDate: "",
    description: "",
    imageUrl: "",
    status: "active", // ✅ CHANGED: lowercase
  });

  useEffect(() => {
    if (offerId) {
      dispatch(getOfferById(offerId));
    } else {
      dispatch(clearSelectedOffer());
      setFormData({
        title: "",
        offerType: "",
        category: "",
        customerId: "",
        targetType: "Customer",
        quantity: "",
        quantityOffer: "",
        target: "Men",
        promoCode: "",
        startDate: "",
        endDate: "",
        description: "",
        imageUrl: "",
        status: "active", // ✅ CHANGED: lowercase
      });
    }
  }, [dispatch, offerId]);

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getCustomers());
  }, [dispatch]);

  useEffect(() => {
    if (selectedOffer && offerId) {
      const offerData = selectedOffer.data || selectedOffer;

      setFormData({
        title: offerData.title || "",
        offerType: offerData.offerType || "",
        category: offerData.category || "",
        customerId: offerData.customerId || "",
        targetType: offerData.targetType || "Customer",
        quantity: offerData.quantity || "",
        quantityOffer: offerData.quantityOffer || "",
        target: offerData.target || "Men",
        promoCode: offerData.promoCode || "",
        startDate: offerData.startDate
          ? new Date(offerData.startDate).toISOString().split("T")[0]
          : "",
        endDate: offerData.endDate
          ? new Date(offerData.endDate).toISOString().split("T")[0]
          : "",
        description: offerData.description || "",
        imageUrl: offerData.imageUrl || "",
        status: offerData.status || "active", // ✅ CHANGED: lowercase
      });
    }
  }, [selectedOffer, offerId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "targetType" && value === "General") {
      setFormData((prev) => ({
        ...prev,
        customerId: "",
      }));
    }

    if (name === "offerType" && value === "Special Offer") {
      setFormData((prev) => ({
        ...prev,
        promoCode: "",
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData((prev) => ({ ...prev, imageUrl: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (
      !formData.title ||
      !formData.offerType ||
      !formData.category ||
      !formData.targetType ||
      !formData.quantity ||
      !formData.quantityOffer ||
      !formData.target ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.description ||
      !formData.imageUrl ||
      !formData.status
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    if (formData.targetType !== "General" && !formData.customerId) {
      toast.error("Customer ID is required for non-general targets!");
      return;
    }

    if (formData.offerType === "Promo Code" && !formData.promoCode) {
      toast.error("Promo code is required for Promo Code offer type!");
      return;
    }

    const payload = {
      title: formData.title.trim(),
      offerType: formData.offerType,
      category: formData.category.trim(),
      customerId:
        formData.targetType === "General" ? undefined : formData.customerId.trim(),
      targetType: formData.targetType,
      quantity: parseInt(formData.quantity),
      quantityOffer: formData.quantityOffer.trim(),
      target: formData.target,
      promoCode:
        formData.offerType === "Promo Code"
          ? formData.promoCode.trim()
          : undefined,
      startDate: formData.startDate,
      endDate: formData.endDate,
      description: formData.description.trim(),
      imageUrl: formData.imageUrl,
      status: formData.status.toLowerCase(), // ✅ ADDED: ensure lowercase
    };

    try {
      if (offerId) {
        const res = await dispatch(
          updateOffer({ id: offerId, updatedData: payload })
        );
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("Offer updated successfully!");
          await dispatch(
            getOffers({
              page: 1,
              limit: 10,
              sortBy: "createdAt",
              sortOrder: "desc",
            })
          );
          navigate("/offers");
        } else {
          toast.error("Failed to update offer.");
        }
      } else {
        const res = await dispatch(addOffer(payload));
        if (res.meta.requestStatus === "fulfilled") {
          toast.success("Offer added successfully!");
          await dispatch(
            getOffers({
              page: 1,
              limit: 10,
              sortBy: "createdAt",
              sortOrder: "desc",
            })
          );
          navigate("/offers");
        } else {
          toast.error("Failed to add offer.");
        }
      }
    } catch (error) {
      console.error("Error saving offer:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Offers</h1>
          <p className="text-sm text-gray-500">Manage promotional offers</p>
        </div>

        {loading && offerId ? (
          <div className="bg-white rounded-lg shadow p-6 max-w-4xl mx-auto text-center">
            <p className="text-gray-500">Loading offer data...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 gap-6">
              {/* Offer Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Offer Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter Offer Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Offer Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Offer Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="offerType"
                    value={formData.offerType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                  >
                    <option value="">Select Offer Type</option>
                    <option value="Promo Code">Promo Code</option>
                    <option value="Special Offer">Special Offer</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

              {formData.offerType === "Promo Code" && (
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Promo Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleChange}
                    placeholder="Enter Promo Code"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm uppercase"
                  />
                </div>
              )}

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={categoryLoading}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                  >
                    <option value="">
                      {categoryLoading
                        ? "Loading categories..."
                        : "Category Type"}
                    </option>
                    {categories && categories.length > 0 ? (
                      categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))
                    ) : (
                      !categoryLoading && (
                        <option disabled>No categories found</option>
                      )
                    )}
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Enter Quantity"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Quantity Offer */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity Offer <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="quantityOffer"
                  value={formData.quantityOffer}
                  onChange={handleChange}
                  placeholder="Enter Quantity Offer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Target */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-6 mt-3">
                  {["Men", "Women", "All"].map((targetOption) => (
                    <label
                      key={targetOption}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="target"
                        value={targetOption}
                        checked={formData.target === targetOption}
                        onChange={handleChange}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700">
                        {targetOption}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Customer ID */}
              {formData.targetType !== "General" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Customer <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="customerId"
                      value={formData.customerId}
                      onChange={handleChange}
                      disabled={customerLoading}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                    >
                      <option value="">
                        {customerLoading
                          ? "Loading customers..."
                          : "Select Customer"}
                      </option>
                      {customerList &&
                      customerList.data &&
                      customerList.data.length > 0 ? (
                        customerList.data.map((customer) => (
                          <option key={customer.id} value={customer.id}>
                            {customer.user.firstName} {customer.user.lastName}
                          </option>
                        ))
                      ) : (
                        !customerLoading && (
                          <option disabled>No customers found</option>
                        )
                      )}
                    </select>
                    <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                  </div>
                </div>
              )}

              {/* Target Type */}
              <div className={formData.targetType !== "General" ? "" : "col-span-2"}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Type <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-6 mt-3">
                  {["Customer", "General", "Bulk Customer"].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="targetType"
                        value={type}
                        checked={formData.targetType === type}
                        onChange={handleChange}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Status - ✅ FIXED */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm appearance-none bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
              </div>

              {/* Dates */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                />
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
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
                  Image Upload <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition">
                  <Upload className="w-8 h-8 text-purple-600 mb-3 mx-auto" />
                  <p className="text-sm text-gray-600 mb-1">
                    Drag & Drop or{" "}
                    <label className="text-purple-600 cursor-pointer hover:underline font-medium">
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
                    Recommended: 1920x400 px, PNG or JPG
                  </p>
                  {formData.imageUrl && (
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="mt-4 mx-auto max-h-48 rounded-lg shadow-sm"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => navigate("/offers")}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={handleSave}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : offerId ? "Update" : "Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}