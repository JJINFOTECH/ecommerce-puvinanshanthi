"use client";
import { useRouter } from "next/navigation";
import CartPage from "@/app/component/Cart/CartPage";
import Navbar from "@/app/layouts/Navbar";
import Footer from "@/app/layouts/Footer";
import { useCart } from "@/app/context/cartContext";

export default function Cart() {
  const router = useRouter();
  const { cartItems, setCartItems } = useCart();

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      router.push("/pages/cart/checkout");
    }
  };

  return (
    <>
      {/* <Navbar /> */}
      <CartPage
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
      {/* <Footer /> */}
    </>
  );
}