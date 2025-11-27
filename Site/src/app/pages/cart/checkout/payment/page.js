"use client";
import { useRouter } from "next/navigation";
import CheckoutPage from "@/app/component/Cart/CheckoutPage";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import { useCart } from "@/app/context/cartContext";

export default function CheckoutPayment() {
  const router = useRouter();
  const { cartItems, setOrderDetails } = useCart();

  const handleConfirmOrder = (details) => {
    setOrderDetails(details);
    router.push("/pages/cart/confirmation");
  };

  const handleBack = () => {
    router.push("/pages/cart/checkout"); 
  };

  return (
    <>
      {/* <Navbar /> */}
      <CheckoutPage 
        step="payment" 
        cartItems={cartItems} 
        onBack={handleBack} 
        onConfirmOrder={handleConfirmOrder} 
      />
      {/* <Footer /> */}
    </>
  );
}