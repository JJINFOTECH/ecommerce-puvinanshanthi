import { createSlice } from "@reduxjs/toolkit";
import {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  checkoutCart,
  applyPromoCode,
} from "../action/cartAction";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    loading: false,
    error: null,
    success: false,
    checkoutData: null,
    checkoutLoading: false,
    checkoutSuccess: false,
    promoCode: null,
    promoDiscount: 0,
    promoLoading: false,
  },
  reducers: {
    clearCartMessage: (state) => {
      state.success = false;
      state.error = null;
    },
    clearCheckoutData: (state) => {
      state.checkoutData = null;
      state.checkoutSuccess = false;
      state.checkoutLoading = false;
    },
    clearPromoCode: (state) => {
      state.promoCode = null;
      state.promoDiscount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add to cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        if (action.payload.cart) {
          state.cartItems = action.payload.cart;
        }
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // Get cart
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload.items || action.payload;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.cartItems = [];
      })

      // Update cart item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.updatedItem;

        if (state.cartItems?.cart?.items) {
          state.cartItems.cart.items = state.cartItems.cart.items.map((item) =>
            item.variantId === updated.productVariantId
              ? { ...item, quantity: updated.quantity }
              : item
          );
        }
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Remove cart item
      .addCase(removeCartItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const removedId = action.payload.productVariantId;

        if (state.cartItems?.cart?.items) {
          state.cartItems.cart.items = state.cartItems.cart.items.filter(
            (item) => item.variantId !== removedId
          );
        }
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Clear cart
      .addCase(clearCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.cartItems = [];
        state.promoCode = null;
        state.promoDiscount = 0;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Checkout cart
      .addCase(checkoutCart.pending, (state) => {
        state.checkoutLoading = true;
        state.error = null;
        state.checkoutSuccess = false;
      })
      .addCase(checkoutCart.fulfilled, (state, action) => {
        state.checkoutLoading = false;
        state.checkoutSuccess = true;
        state.checkoutData = action.payload;
      })
      .addCase(checkoutCart.rejected, (state, action) => {
        state.checkoutLoading = false;
        state.error = action.payload;
        state.checkoutSuccess = false;
      })

      // Apply promo code
      .addCase(applyPromoCode.pending, (state) => {
        state.promoLoading = true;
        state.error = null;
      })
      .addCase(applyPromoCode.fulfilled, (state, action) => {
        state.promoLoading = false;
        state.promoCode = action.payload.promoCode;
        state.promoDiscount = action.payload.discount || 0;
      })
      .addCase(applyPromoCode.rejected, (state, action) => {
        state.promoLoading = false;
        state.error = action.payload;
        state.promoCode = null;
        state.promoDiscount = 0;
      });
  },
});

export const { clearCartMessage, clearCheckoutData, clearPromoCode } =
  cartSlice.actions;
export default cartSlice.reducer;