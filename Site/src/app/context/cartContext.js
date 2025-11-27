"use client";
import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Saree",
      size: "Free Size",
      price: 120,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
    },
    {
      id: 2,
      name: "Saree",
      size: "Free Size",
      price: 120,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
    },
  ]);

  const [orderDetails, setOrderDetails] = useState(null);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, orderDetails, setOrderDetails }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
