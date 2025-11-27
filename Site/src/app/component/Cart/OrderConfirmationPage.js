'use client';
import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { getOrderById } from '@/redux/action/orderAction';
import { API_BASE_URL } from '@/redux/baseurl';
import Navbar from '@/app/layouts/Navbar';
import Footer from '@/app/layouts/Footer';

export default function OrderConfirmation() {
  const [showOrderSuccessPopup, setShowOrderSuccessPopup] = useState(false);
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();

  const orderId = params?.id;
  const { selectedOrder, loading, error } = useSelector((state) => state.orders);
  const activeStep = 'confirmation';

  useEffect(() => {
    if (orderId) {
      dispatch(getOrderById(orderId));
    }
  }, [orderId, dispatch]);

  const getProgressWidth = () => '100%';

  const handleOkClick = () => setShowOrderSuccessPopup(true);
  const closeOrderPopup = () => {
    setShowOrderSuccessPopup(false);
    router.push("/pages/home");
  };

  // Product Image Logic
  const getProductImage = (orderItem) => {
    const variant = orderItem.productVariant;
    const product = variant?.product;

    if (variant?.imageUrl) {
      const url = variant.imageUrl;
      return url.startsWith("http") || url.startsWith("data:image")
        ? url
        : url.startsWith("/uploads")
        ? `${API_BASE_URL}${url}`
        : `${API_BASE_URL}/uploads/products/${url}`;
    }

    if (product?.imageUrls?.length > 0) {
      const url = product.imageUrls[0];
      return url.startsWith("http") || url.startsWith("data:image")
        ? url
        : url.startsWith("/uploads")
        ? `${API_BASE_URL}${url}`
        : `${API_BASE_URL}/uploads/products/${url}`;
    }

    if (product?.thumbnail) {
      const url = product.thumbnail;
      return url.startsWith("http") || url.startsWith("data:image")
        ? url
        : url.startsWith("/uploads")
        ? `${API_BASE_URL}${url}`
        : `${API_BASE_URL}/uploads/products/${url}`;
    }

    return '/no-image.png';
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-orange-50 p-4 md:p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading order details...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !selectedOrder) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-orange-50 p-4 md:p-8 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 mb-4">Order not found or failed to load</p>
            <button
              onClick={() => router.push("/pages/orders")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-full"
            >
              Go to Orders
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-orange-50 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif text-purple-900 mb-8">Order Confirmation</h1>

          <div className="bg-white rounded-2xl p-8 shadow-sm">

            {/* Progress Tracker */}
            <div className="relative mb-10">
              <div className="absolute top-1/2 left-[25%] right-[25%] h-1 bg-gray-200 rounded-full -translate-y-1/2">
                <div
                  className="h-1 bg-purple-600 rounded-full transition-all duration-500"
                  style={{ width: getProgressWidth() }}
                />
              </div>

              <div className="flex justify-between relative z-10">
                {[
                  { step: "address", label: "Address" },
                  { step: "confirmation", label: "Confirmation" },
                ].map(({ step, label }) => (
                  <div key={step} className="flex flex-col items-center text-center w-1/2">
                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-full border-2 ${
                        "bg-purple-600 border-purple-600 text-white"
                      }`}
                    >
                      <Check size={20} />
                    </div>
                    <span className="mt-2 text-xs font-medium text-gray-600">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Success */}
            <div className="mb-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Check size={28} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">Order Placed Successfully!</h2>
              <p className="text-sm text-gray-600 mt-1">Order Number: {selectedOrder.orderNumber}</p>
            </div>

            {/* Order Items */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
              {selectedOrder.orderItems?.map((item) => (
                <div key={item.id} className="flex items-start gap-4 mb-4 pb-4 border-b last:border-b-0">
                  <img
                    src={getProductImage(item)}
                    alt={item.productName}
                    className="w-16 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.productName}</h3>
                    <p className="text-sm text-gray-500">{item.variantDetails}</p>
                    <p className="text-xs text-gray-500 mt-1">Quantity: {item.quantity}</p>
                    <p className="text-base font-bold text-gray-900 mt-1">₹{item.unitPrice}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Customer Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Customer Details</h3>
              <p className="text-sm text-gray-600">
                {selectedOrder.user.firstName} {selectedOrder.user.lastName} <br />
                Email: {selectedOrder.user.emailId} <br />
                Phone: {selectedOrder.user.mobileNumber}
              </p>
            </div>

            {/* Delivery Address */}
            {selectedOrder.address && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Delivery Address</h3>
                <p className="text-sm text-gray-600 leading-6">
                  {selectedOrder.address.fullName}<br />
                  {selectedOrder.address.address1}
                  {selectedOrder.address.address2 && `, ${selectedOrder.address.address2}`}<br />
                  {selectedOrder.address.city}, {selectedOrder.address.state} - {selectedOrder.address.zipCode}<br />
                  {selectedOrder.address.country}<br />
                  Phone: {selectedOrder.address.mobileNumber}
                </p>
              </div>
            )}

            {/* Order Information */}
            <div className="bg-white rounded-lg p-4 mb-6 border">
              <h3 className="font-semibold text-gray-900 mb-3">Order Information</h3>
              <div className="text-sm text-gray-700 space-y-2">
                <p><strong>Order Number:</strong> {selectedOrder.orderNumber}</p>
                <p><strong>Order Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                <p><strong>Status:</strong> {selectedOrder.status}</p>
                <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus}</p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t pt-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{selectedOrder.subtotal?.toFixed(2)}</span>
                </div>

                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Discount</span>
                    <span className="text-red-500">-₹{selectedOrder.discount?.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Tax (GST)</span>
                  <span>₹{selectedOrder.taxAmount?.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>
                    {selectedOrder.shippingCharge === 0 ? "Free" : `₹${selectedOrder.shippingCharge}`}
                  </span>
                </div>

                <div className="pt-3 border-t flex justify-between font-bold text-lg">
                  <span>Total Amount</span>
                  <span>₹{selectedOrder.totalAmount?.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
              <button
                onClick={() => router.push(`/pages/orders/${selectedOrder.id}/invoice`)}
                className="px-3 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                View Invoice
              </button>
              <button
                onClick={() => router.push("/pages/orders")}
                className="px-3 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                My Orders
              </button>
              <button
                onClick={() => router.push("/pages/support")}
                className="px-3 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Support
              </button>
              <button
                onClick={() => window.print()}
                className="px-3 py-2 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Print
              </button>
            </div>

            <button
              onClick={handleOkClick}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-full"
            >
              Continue Shopping
            </button>
          </div>
        </div>

        {/* Success Popup */}
        {showOrderSuccessPopup && (
          <div className="fixed inset-0 backdrop-blur-md bg-black bg-opacity-20 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Check size={28} className="text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
              <p className="text-gray-600 mb-6">
                Your order has been confirmed. We'll notify you once it's shipped.
              </p>
              <button
                onClick={closeOrderPopup}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-full"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
