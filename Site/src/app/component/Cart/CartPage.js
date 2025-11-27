"use client";
import React, { useState, useEffect } from "react";
import { Trash2, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import {
  getCart,
  updateCartItem,
  removeCartItem,
} from "@/redux/action/cartAction";

const CartPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { cartItems, loading } = useSelector((state) => state.cart);

  const [showPromoPopup, setShowPromoPopup] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  // ---------------------------
  // FETCH CART ITEMS ON LOAD
  // ---------------------------
  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // ---------------------------
  // GET ARRAY SAFELY
  // ---------------------------
  const items = cartItems?.cart?.items || [];

  // ---------------------------
  // CALCULATIONS
  // ---------------------------
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = subtotal * 0.2;
  const deliveryFee = 0;
  const total = subtotal - discount + deliveryFee;


  const handleQuantityChange = (variantId, newQty) => {
    if (newQty < 1) return;

   dispatch(updateCartItem({ variantId: String(variantId), quantity: newQty }));

  };

 
  const handleRemove = (productVariantId) => {
   dispatch(removeCartItem(String(productVariantId)));

  };


  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!isAuthenticated) {
      localStorage.setItem("redirectAfterLogin", "/pages/cart/checkout");
      router.push("/pages/login");
      return;
    }

    router.push("/pages/cart/checkout");
  };

  // ---------------------------
  // LOADING STATE
  // ---------------------------
  if (loading) {
    return (
      <div className="p-10 text-center text-xl text-gray-700">
        Loading your cart...
      </div>
    );
  }

  // ---------------------------
  // UI
  // ---------------------------
  return (
    <div className="min-h-screen bg-orange-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif text-purple-900 mb-8">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* CART ITEMS */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">

            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">Your cart is empty.</p>
                <button
                  onClick={() => router.push("/pages/home")}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-full"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex items-start gap-4 mb-6 pb-6 border-b last:border-b-0"
                >
                  {/* IMAGE */}
                  <img
                    src={item.image || "/no-image.png"}
                    alt={item.productName}
                    className="w-20 h-28 object-cover rounded-lg"
                  />

                  {/* PRODUCT INFO */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.productName}
                    </h3>

                    <p className="text-sm text-gray-500 mb-2">
                      {item.variantName}
                    </p>

                    <p className="text-lg font-bold text-gray-900">
                      ₹{item.price}
                    </p>

                    {/* QUANTITY CONTROLS */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.variantId, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center bg-green-700 hover:bg-green-800 text-white rounded-md"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleQuantityChange(item.variantId, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center bg-green-700 hover:bg-green-800 text-white rounded-md"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  {/* REMOVE BUTTON */}
                  <button
                    onClick={() => handleRemove(item.variantId)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white rounded-2xl p-6 shadow-sm h-fit">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Discount (-20%)</span>
                <span className="text-red-500">-₹{discount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>Free</span>
              </div>

              <div className="pt-3 border-t flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={items.length === 0}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full mb-3"
            >
              Go to Checkout →
            </button>

            <button
              onClick={() => router.push("/pages/home")}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-full"
            >
              Continue Shopping →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
