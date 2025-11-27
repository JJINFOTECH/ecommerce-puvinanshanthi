import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Add item to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (cartData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/cart/add`, cartData, {
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to add item to cart" }
      );
    }
  }
);

// Get all cart items
export const getCart = createAsyncThunk(
  "cart/getCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/cart`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch cart" }
      );
    }
  }
);

// Update cart item quantity
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async ({ variantId, quantity }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/cart/update`,
        {
          productVariantId: String(variantId),
          quantity: quantity,
        },
        {
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeader(),
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Remove item from cart
export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async (productVariantId, { rejectWithValue }) => {
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/cart/remove/${productVariantId}`,
        {
          headers: getAuthHeader(),
        }
      );
      return { productVariantId, data: response.data };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to remove cart item" }
      );
    }
  }
);

// Clear entire cart
export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/cart/clear`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to clear cart" }
      );
    }
  }
);

// Checkout cart
export const checkoutCart = createAsyncThunk(
  "cart/checkoutCart",
  async (checkoutData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/cart/checkout`,
        checkoutData,
        {
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeader(),
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to checkout" }
      );
    }
  }
);

// Apply promo code
export const applyPromoCode = createAsyncThunk(
  "cart/applyPromoCode",
  async (promoCode, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/cart/promo`,
        { promoCode },
        {
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeader(),
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Invalid promo code" }
      );
    }
  }
);