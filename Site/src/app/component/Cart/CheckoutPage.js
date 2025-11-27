"use client";
import { Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { getCart, clearCart } from "@/redux/action/cartAction";
import { createOrder } from "@/redux/action/orderAction";
import { clearCreateStatus } from "@/redux/slicer/orderSlice";
import { API_BASE_URL } from "@/redux/baseurl";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import { addAddress, getUserAddresses } from "@/redux/action/addressAction";
import { selectAddress, clearAddressMessage } from "@/redux/slicer/addressSlice";

const CheckoutPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const { addresses, selectedAddress, loading: addressLoading, success: addressSuccess } = useSelector((state) => state.address);
  const { createLoading, createSuccess, createdOrder } = useSelector((state) => state.orders);

  const [step, setStep] = useState("address");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: user?.emailId || "",
    address1: "",
    address2: "",
    landmark: "",
    city: "",
    state: "",
    country: "India",
    zipCode: "",
    addressType: "home",
  });

  // Fetch cart and addresses on mount
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem("redirectAfterLogin", "/pages/cart/checkout");
      router.push("/pages/login");
      return;
    }
    
    dispatch(getCart());
    if (user?.id) {
      dispatch(getUserAddresses(user.id));
    }
  }, [isAuthenticated, user, dispatch, router]);

  // Handle address added successfully
  useEffect(() => {
    if (addressSuccess) {
      setShowAddressForm(false);
      dispatch(clearAddressMessage());
      // Refresh addresses
      if (user?.id) {
        dispatch(getUserAddresses(user.id));
      }
    }
  }, [addressSuccess, user, dispatch]);

  // Redirect after order creation
  useEffect(() => {
    if (createSuccess && createdOrder) {
      // Clear cart after successful order
      dispatch(clearCart());
      // Move to confirmation step to show order details
      setStep("confirmation");
      dispatch(clearCreateStatus());
    }
  }, [createSuccess, createdOrder, dispatch]);

  const getCartItemsArray = () => {
    if (!cartItems) return [];
    if (Array.isArray(cartItems)) return cartItems;
    if (cartItems.data && Array.isArray(cartItems.data)) return cartItems.data;
    if (cartItems.items && Array.isArray(cartItems.items)) return cartItems.items;
    if (cartItems.cart && cartItems.cart.items && Array.isArray(cartItems.cart.items)) return cartItems.cart.items;
    return [];
  };

  const cartItemsArray = getCartItemsArray();

  const subtotal = cartItemsArray.reduce((sum, item) => {
    const price = item.variant?.price || item.product?.basePrice || item.price || 0;
    const quantity = item.quantity || 1;
    return sum + (price * quantity);
  }, 0);

  const discount = subtotal * 0.20;
  const shippingCost = shippingMethod === "standard" ? 0 : 50;
  const total = subtotal - discount + shippingCost;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectAddress = (address) => {
    dispatch(selectAddress(address));
  };

  const handleAddNewAddress = async () => {
    if (!formData.fullName || !formData.mobileNumber || !formData.address1 || !formData.city || !formData.state || !formData.zipCode) {
      alert("Please fill all required address fields");
      return;
    }

    const addressData = {
      userId: user.id,
      fullName: formData.fullName,
      mobileNumber: formData.mobileNumber,
      address1: formData.address1,
      address2: formData.address2 || "",
      landmark: formData.landmark || "",
      city: formData.city,
      state: formData.state,
      country: formData.country,
      zipCode: formData.zipCode,
      addressType: formData.addressType,
      isDefault: addresses.length === 0,
    };

    await dispatch(addAddress(addressData));
    
    // Reset form
    setFormData({
      ...formData,
      fullName: "",
      mobileNumber: "",
      address1: "",
      address2: "",
      landmark: "",
      city: "",
      state: "",
      zipCode: "",
    });
  };

  const handleConfirmOrder = async () => {
    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    if (cartItemsArray.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const orderData = {
      userId: user.id,
      addressId: selectedAddress.id,
      shippingCharge: shippingCost,
      orderItems: cartItemsArray.map(item => ({
        productId: item.productId || item.product?.id,
        sizeId: item.variant?.size?.id || item.sizeId || null,
        colorId: item.variant?.color?.id || item.colorId || null,
        quantity: item.quantity,
      })),
    };

    dispatch(createOrder(orderData));
  };

  const getProgressWidth = () => {
    if (step === "address") return "0%";
    if (step === "confirmation") return "100%";
    return "0%";
  };

  const getProductImage = (item) => {
    const product = item.product;
    if (!product) return '/no-image.png';

    if (item.variant?.imageUrl) {
      const url = item.variant.imageUrl;
      if (url.startsWith("http") || url.startsWith("data:image")) {
        return url;
      }
      return url.startsWith("/uploads") ? `${API_BASE_URL}${url}` : `${API_BASE_URL}/uploads/products/${url}`;
    }

    if (item.image) {
      const url = item.image;
      if (url.startsWith("http") || url.startsWith("data:image")) {
        return url;
      }
      return url.startsWith("/uploads") ? `${API_BASE_URL}${url}` : `${API_BASE_URL}/uploads/products/${url}`;
    }

    if (product.imageUrls && product.imageUrls.length > 0) {
      const url = product.imageUrls[0];
      if (url.startsWith("http") || url.startsWith("data:image")) {
        return url;
      }
      return url.startsWith("/uploads") ? `${API_BASE_URL}${url}` : `${API_BASE_URL}/uploads/products/${url}`;
    }

    if (product.thumbnail) {
      const url = product.thumbnail;
      if (url.startsWith("http") || url.startsWith("data:image")) {
        return url;
      }
      return url.startsWith("/uploads") ? `${API_BASE_URL}${url}` : `${API_BASE_URL}/uploads/products/${url}`;
    }

    return '/no-image.png';
  };

  const handleBackToHome = () => {
    router.push("/pages/home");
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-orange-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif text-purple-900 mb-8">
            {step === "confirmation" ? "Order Confirmation" : "Checkout"}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT SIDE - Order Summary */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
                {cartItemsArray.length === 0 && !createdOrder ? (
                  <p className="text-gray-600">Your cart is empty.</p>
                ) : (
                  (step === "confirmation" && createdOrder?.items ? createdOrder.items : cartItemsArray).map((item, index) => {
                    const product = item.product;
                    const variant = item.variant;
                    const price = variant?.price || product?.basePrice || item.price || 0;
                    const productName = product?.name || item.productName || 'Product';
                    
                    return (
                      <div key={item.id || index} className="flex items-start gap-4 mb-6 last:mb-0">
                        <img
                          src={getProductImage(item)}
                          alt={productName}
                          className="w-16 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-sm">{productName}</h3>
                          <p className="text-xs text-gray-500">
                            {variant?.color?.name && `${variant.color.name}`}
                            {variant?.size?.name && ` / ${variant.size.name}`}
                            {item.variantName && item.variantName}
                          </p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          <p className="text-base font-bold text-gray-900 mt-1">₹{price}</p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{(createdOrder?.subtotal || subtotal).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Discount (-20%)</span>
                    <span className="text-red-500">-₹{(createdOrder?.discount || discount).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>{(createdOrder?.shippingCost || shippingCost) === 0 ? "Free" : `₹${createdOrder?.shippingCost || shippingCost}`}</span>
                  </div>
                  <div className="pt-3 border-t flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{(createdOrder?.total || total).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Checkout Steps */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              {/* STEP TRACKER */}
              <div className="relative mb-10">
                <div className="absolute top-1/2 left-[25%] right-[25%] h-1 bg-gray-200 rounded-full -translate-y-1/2">
                  <div
                    className="h-1 bg-purple-600 rounded-full transition-all duration-500"
                    style={{ width: getProgressWidth() }}
                  />
                </div>

                <div className="flex justify-between relative z-10">
                  {[
                    { stepName: "address", label: "Address" },
                    { stepName: "confirmation", label: "Confirmation" },
                  ].map(({ stepName, label }, index) => {
                    const isCompleted = step === "confirmation" && index === 0;
                    const isActive = step === stepName;

                    return (
                      <div key={stepName} className="flex flex-col items-center text-center w-1/2">
                        <div
                          className={`w-10 h-10 flex items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                            isActive
                              ? "bg-purple-600 border-purple-600 text-white"
                              : isCompleted
                              ? "bg-purple-600 border-purple-600 text-white"
                              : "bg-white border-gray-300 text-gray-500"
                          }`}
                        >
                          {isCompleted ? <Check size={20} /> : index + 1}
                        </div>
                        <span className={`mt-2 text-xs font-medium ${isActive ? "text-purple-700" : "text-gray-600"}`}>
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STEP 1: ADDRESS */}
              {step === "address" && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Delivery Address</h2>

                  {/* Existing Addresses */}
                  {addresses.length > 0 && (
                    <div className="mb-6 space-y-3">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">Select Address:</h3>
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          onClick={() => handleSelectAddress(address)}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            selectedAddress?.id === address.id
                              ? "border-purple-600 bg-purple-50"
                              : "border-gray-200 hover:border-purple-300"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-gray-900">
                                  {address.fullName}
                                </span>
                                {address.addressType && (
                                  <span className="px-2 py-0.5 bg-gray-200 text-xs rounded">
                                    {address.addressType}
                                  </span>
                                )}
                                {address.isDefault && (
                                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                                    Default
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600">
                                {address.address1}
                                {address.address2 && `, ${address.address2}`}
                              </p>
                              {address.landmark && (
                                <p className="text-sm text-gray-600">Landmark: {address.landmark}</p>
                              )}
                              <p className="text-sm text-gray-600">
                                {address.city}, {address.state} - {address.zipCode}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">Phone: {address.mobileNumber}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Address Button */}
                  {!showAddressForm && (
                    <button
                      onClick={() => setShowAddressForm(true)}
                      className="mb-6 text-purple-600 font-medium hover:text-purple-700"
                    >
                      + Add New Address
                    </button>
                  )}

                  {/* New Address Form */}
                  {showAddressForm && (
                    <div className="mb-6 p-4 border border-gray-200 rounded-lg">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">New Address:</h3>
                      <div className="space-y-4">
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Full Name *"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />

                        <input
                          type="text"
                          name="mobileNumber"
                          placeholder="Mobile Number *"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />

                        <input
                          type="text"
                          name="address1"
                          placeholder="Address Line 1 *"
                          value={formData.address1}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />

                        <input
                          type="text"
                          name="address2"
                          placeholder="Address Line 2 (Apartment, Suite, etc.)"
                          value={formData.address2}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />

                        <input
                          type="text"
                          name="landmark"
                          placeholder="Landmark"
                          value={formData.landmark}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />

                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            name="city"
                            placeholder="City *"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                          <input
                            type="text"
                            name="state"
                            placeholder="State *"
                            value={formData.state}
                            onChange={handleInputChange}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            name="zipCode"
                            placeholder="Pincode *"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                          <input
                            type="text"
                            name="country"
                            placeholder="Country *"
                            value={formData.country}
                            onChange={handleInputChange}
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>

                        <select
                          name="addressType"
                          value={formData.addressType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                          <option value="home">Home</option>
                          <option value="office">Office</option>
                          <option value="other">Other</option>
                        </select>

                        <div className="flex gap-3">
                          <button
                            onClick={handleAddNewAddress}
                            disabled={addressLoading}
                            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-full transition-colors disabled:opacity-50"
                          >
                            {addressLoading ? "Saving..." : "Save Address"}
                          </button>
                          <button
                            onClick={() => setShowAddressForm(false)}
                            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-full transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Shipping Method */}
                  <div className="space-y-4 mb-6">
                    <h3 className="text-sm font-medium text-gray-700">Shipping Method:</h3>
                    <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-purple-300">
                      <input
                        type="radio"
                        checked={shippingMethod === "standard"}
                        onChange={() => setShippingMethod("standard")}
                        className="w-4 h-4 accent-purple-600"
                      />
                      <span className="text-sm">
                        Standard Shipping <span className="font-semibold">5-7 Days</span> - Free
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-purple-300">
                      <input
                        type="radio"
                        checked={shippingMethod === "express"}
                        onChange={() => setShippingMethod("express")}
                        className="w-4 h-4 accent-purple-600"
                      />
                      <span className="text-sm">
                        Express Shipping <span className="font-semibold">1-2 Days</span> - ₹50
                      </span>
                    </label>
                  </div>

                  <button
                    onClick={handleConfirmOrder}
                    disabled={!selectedAddress || createLoading}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full transition-colors"
                  >
                    {createLoading ? "Processing Order..." : "Confirm Order (Cash on Delivery)"}
                  </button>
                </div>
              )}

              {/* STEP 2: CONFIRMATION */}
              {step === "confirmation" && createdOrder && (
                <div>
                  <div className="mb-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Check size={28} className="text-green-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Order Placed Successfully!</h2>
                    <p className="text-sm text-gray-600 mb-2">Order ID: #{createdOrder.id}</p>
                    <p className="text-sm text-gray-500">Thank you for your purchase!</p>
                  </div>

                  {/* Delivery Address */}
                  {selectedAddress && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Delivery Address</h3>
                      <p className="text-sm text-gray-600">
                        {selectedAddress.fullName}<br />
                        {selectedAddress.address1}
                        {selectedAddress.address2 && `, ${selectedAddress.address2}`}<br />
                        {selectedAddress.landmark && `Landmark: ${selectedAddress.landmark}`}
                        {selectedAddress.landmark && <br />}
                        {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.zipCode}<br />
                        Phone: {selectedAddress.mobileNumber}
                      </p>
                    </div>
                  )}

                  {/* Payment Info */}
                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Payment Method</h3>
                    <p className="text-sm text-gray-600">Cash on Delivery</p>
                    <p className="text-xs text-gray-500 mt-1">Payment will be collected upon delivery</p>
                  </div>

                  {/* Shipping Info */}
                  <div className="bg-purple-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Shipping Method</h3>
                    <p className="text-sm text-gray-600">
                      {createdOrder.shippingMethod === "standard" 
                        ? "Standard Shipping (5-7 Days) - Free" 
                        : "Express Shipping (1-2 Days) - ₹50"}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <button 
                      onClick={() => router.push(`/pages/orders/${createdOrder.id}`)}
                      className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      View Order Details
                    </button>
                    <button 
                      onClick={() => router.push("/pages/orders")}
                      className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      My Orders
                    </button>
                  </div>

                  <button
                    onClick={handleBackToHome}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-full transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutPage;