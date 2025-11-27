import { createSlice } from "@reduxjs/toolkit";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getUserOrders,
} from "../action/orderAction";

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orderList: [],
    selectedOrder: null,
    userOrders: [],
    loading: false,
    error: null,
    updateLoading: false,
    updateSuccess: false,
    createLoading: false,
    createSuccess: false,
    createdOrder: null,
  },
  reducers: {
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
      state.updateSuccess = false;
    },
    clearUpdateStatus: (state) => {
      state.updateSuccess = false;
      state.updateLoading = false;
    },
    clearCreateStatus: (state) => {
      state.createSuccess = false;
      state.createLoading = false;
      state.createdOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Orders
      .addCase(getOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orderList = action.payload;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Order By ID
      .addCase(getOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedOrder = action.payload;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.createLoading = true;
        state.error = null;
        state.createSuccess = false;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.createLoading = false;
        state.createSuccess = true;
        state.createdOrder = action.payload;
        state.orderList.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
        state.createSuccess = false;
      })

      // Update Order Status
      .addCase(updateOrderStatus.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
        state.updateSuccess = false;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.updateSuccess = true;
        state.selectedOrder = action.payload;
        const index = state.orderList.findIndex(
          (order) => order.id === action.payload.id
        );
        if (index !== -1) {
          state.orderList[index] = action.payload;
        }
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload;
        state.updateSuccess = false;
      })

      // Get User Orders
      .addCase(getUserOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.userOrders = action.payload;
      })
      .addCase(getUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedOrder, clearUpdateStatus, clearCreateStatus } =
  orderSlice.actions;
export default orderSlice.reducer;