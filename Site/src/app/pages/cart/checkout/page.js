"use client";
import { useRouter } from "next/navigation";
import CheckoutPage from "@/app/component/Cart/CheckoutPage";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import { useCart } from "@/app/context/cartContext";
import { useAuth } from "@/app/context/authContext";


export default function CheckoutAddress() {
  const router = useRouter();
  const { cartItems } = useCart();
  const { user } = useAuth();

  const handleNextPayment = () => {
    
    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/pages/cart/checkout/address");
      router.push("/pages/auth/signup");
      return;
    }

    router.push("/pages/cart/checkout/payment");
  };

  const handleBack = () => {
    router.push("/pages/cart");
  };

  return (
    <>
      {/* <Navbar /> */}
      <CheckoutPage
        step="address"
        cartItems={cartItems}
        onNextStep={handleNextPayment}
        onBack={handleBack}
      />
      {/* <Footer /> */}
    </>
  );
}
