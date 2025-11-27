import React, { useState } from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";

export default function BusinessManagement() {
  const [activeTab, setActiveTab] = useState("business");
  const [formData, setFormData] = useState({
    // Business Information
    businessName: "",
    gstNumber: "",
    email: "",
    phoneNumber: "",
    website: "",
    businessAddress: "",
    // Tax
    // defaultGstRate: "",
    // cgst: "",
    // sgst: "",
    // Delivery
    freeDeliveryAbove: "",
    standardDeliveryCharges: "",
    expressDeliveryCharges: "",
    standardDeliveryDays: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Form data saved:", formData);
    alert("Business details saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Business Management
        </h1>
        <p className="text-sm text-gray-500">Update your business details</p>
      </div>


      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="flex gap-2 p-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("business")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "business"
                ? "bg-purple-600 text-white"
                : "text-purple-600 hover:bg-purple-50"
            }`}
          >
            Business Information
          </button>
          {/* <button
            onClick={() => setActiveTab("tax")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "tax"
                ? "bg-purple-600 text-white"
                : "text-purple-600 hover:bg-purple-50"
            }`}
          >
            Tax
          </button> */}
          <button
            onClick={() => setActiveTab("delivery")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "delivery"
                ? "bg-purple-600 text-white"
                : "text-purple-600 hover:bg-purple-50"
            }`}
          >
            Delivery
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Business Information Tab */}
          {activeTab === "business" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="Enter First Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GST Number
                </label>
                <input
                  type="text"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  placeholder="Enter Last Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter Phone Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="Enter Website Link"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Address
                </label>
                <input
                  type="text"
                  name="businessAddress"
                  value={formData.businessAddress}
                  onChange={handleChange}
                  placeholder="Enter Address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          )}

          {/* Tax Tab */}
          {/* {activeTab === "tax" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default GST Rate %
                </label>
                <input
                  type="text"
                  name="defaultGstRate"
                  value={formData.defaultGstRate}
                  onChange={handleChange}
                  placeholder="Enter GST"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CGST%
                </label>
                <input
                  type="text"
                  name="cgst"
                  value={formData.cgst}
                  onChange={handleChange}
                  placeholder="Enter Last Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SGST%
                </label>
                <input
                  type="text"
                  name="sgst"
                  value={formData.sgst}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          )} */}

          {/* Delivery Tab */}
          {activeTab === "delivery" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Free Delivery Above ₹
                </label>
                <input
                  type="text"
                  name="freeDeliveryAbove"
                  value={formData.freeDeliveryAbove}
                  onChange={handleChange}
                  placeholder="Enter Free Delivery  Amount"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Standard Delivery Charges ₹
                </label>
                <input
                  type="text"
                  name="standardDeliveryCharges"
                  value={formData.standardDeliveryCharges}
                  onChange={handleChange}
                  placeholder="Enter Standard Delivery Charges"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Express Delivery Charges ₹
                </label>
                <input
                  type="text"
                  name="expressDeliveryCharges"
                  value={formData.expressDeliveryCharges}
                  onChange={handleChange}
                  placeholder="Enter Express Delivery Charges"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Standard Delivery Terms (Day)
                </label>
                <input
                  type="text"
                  name="standardDeliveryDays"
                  value={formData.standardDeliveryDays}
                  onChange={handleChange}
                  placeholder="Enter Standard Delivery Days"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSave}
              className="px-8 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}