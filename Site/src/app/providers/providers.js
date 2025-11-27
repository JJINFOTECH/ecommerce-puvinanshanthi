"use client";

import { AuthProvider } from "../context/authContext";
import { CartProvider } from "../context/cartContext";
import ReduxProvider from "./reduxProvider";


export default function Providers({ children }) {
  return (
    <ReduxProvider>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </ReduxProvider>
  );
}
