import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getProducts } from "../../redux/action/productAction";
import { getStockById, createStock, updateStock, getStocks } from "../../redux/action/stockAction";
import { clearSelectedStock } from "../../redux/slice/stockSlice";
import toast from "react-hot-toast";

export default function AddEditInventory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const stockId = searchParams.get("id");

  const { selectedStock } = useSelector((state) => state.stocks);
  const { productList, loading, error } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    productId: "",
    quantity: "",
  });

  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (stockId) {
      setIsEditMode(true);
      dispatch(getStockById(stockId));
    } else {
      setIsEditMode(false);
      dispatch(clearSelectedStock());
      setFormData({ productId: "", quantity: "" });
    }
  }, [dispatch, stockId]);

  
  useEffect(() => {
    if (selectedStock && stockId) {
      setFormData({
        productId: selectedStock.productId || "",
        quantity: selectedStock.quantity || "",
      });
    }
  }, [selectedStock, stockId]);

 
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.productId || !formData.quantity) {
      return toast.error(" Please select a product and enter quantity");
    }

    const product = productList?.find((p) => p.id === formData.productId);
    if (!product) {
      return toast.error(" Product not found");
    }

    try {
      const stockData = {
        productId: formData.productId,
        quantity: parseInt(formData.quantity, 10),
        productName: product.name, 
      };

      if (isEditMode && stockId) {
        
        await dispatch(updateStock({ id: stockId, stockData })).unwrap();
        toast.success(` Stock updated successfully for ${product.name}`);
      } else {
        
        await dispatch(createStock(stockData)).unwrap();
        toast.success(` Stock created successfully for ${product.name}`);
      }

      
      await dispatch(getStocks());
      navigate("/inventory");
    } catch (error) {
      console.error(error);
      toast.error(` Failed to ${isEditMode ? "update" : "create"} stock`);
    }
  };

  const getProductName = (productId) => {
    const product = productList?.find((p) => p.id === productId);
    return product?.name || "Unknown Product";
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          {isEditMode ? "Edit Stock" : "Add Stock"}
        </h1>
        <p className="text-gray-500 text-sm">
          {isEditMode ? "Update stock quantity for the product" : "Add new stock entry for a product"}
        </p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-2xl">
        <div className="space-y-4">
          {/* Product Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product <span className="text-red-500">*</span>
            </label>
            <select
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              disabled={isEditMode} 
              className={`w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                isEditMode ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
            >
              <option value="">Select Product</option>
              {Array.isArray(productList) && productList.length > 0 ? (
                productList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} {p.sku ? `(${p.sku})` : ""}
                  </option>
                ))
              ) : (
                <option disabled>Loading products...</option>
              )}
            </select>
            {isEditMode && (
              <p className="text-xs text-gray-500 mt-1">
                Product cannot be changed in edit mode
              </p>
            )}
          </div>

          {/* Quantity Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="quantity"
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              {isEditMode
                ? "Enter the new total quantity (this will replace the current quantity)"
                : "Enter the initial stock quantity"}
            </p>
          </div>

          {/* Current Stock Info (Edit Mode Only) */}
          {isEditMode && selectedStock && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Current Stock Information</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Total Stock</p>
                  <p className="font-semibold text-gray-900">{selectedStock.quantity}</p>
                </div>
                <div>
                  <p className="text-gray-600">Reserved</p>
                  <p className="font-semibold text-gray-900">{selectedStock.reservedQuantity}</p>
                </div>
                <div>
                  <p className="text-gray-600">Available</p>
                  <p className="font-semibold text-gray-900">{selectedStock.availableQuantity}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-6 pt-6 border-t">
          <button
            onClick={() => navigate("/inventory")}
            className="px-6 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            {isEditMode ? "Update Stock" : "Create Stock"}
          </button>
        </div>
      </div>

      {/* Summary Preview (Edit Mode) */}
      {isEditMode && formData.quantity && selectedStock && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-2xl mt-6">
          <h3 className="text-sm font-medium text-gray-700 mb-4">Update Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Product:</span>
              <span className="font-medium">{getProductName(formData.productId)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Current Quantity:</span>
              <span className="font-medium">{selectedStock.quantity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New Quantity:</span>
              <span className="font-medium">{formData.quantity}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="text-gray-600">Change:</span>
              <span
                className={`font-medium ${
                  parseInt(formData.quantity) - selectedStock.quantity > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {parseInt(formData.quantity) - selectedStock.quantity > 0 ? "+" : ""}
                {parseInt(formData.quantity) - selectedStock.quantity}
              </span>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg max-w-2xl">
          <p className="text-red-700 text-sm font-medium">
            {error.message || "Something went wrong"}
          </p>
        </div>
      )}
    </div>
  );
}