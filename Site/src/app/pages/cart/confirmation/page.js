"use client";
import { useRouter } from "next/navigation";
import OrderConfirmationPage from "@/app/component/Cart/OrderConfirmationPage";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import { useCart } from "@/app/context/cartContext";

export default function Confirmation() {
  
  const { cartItems, orderDetails, setOrderDetails, setCartItems } = useCart();

  const handleContinueShopping = () => {
    setCartItems([]);
    setOrderDetails(null);
  };

  return (
    <>
      {/* <Navbar /> */}
      <OrderConfirmationPage
        cartItems={cartItems}
        orderDetails={orderDetails}
        onContinue={handleContinueShopping}
      />
      {/* <Footer /> */}
    </>
  );
}