import { createSlice } from "@reduxjs/toolkit";
import { getOrders, getOrderById, updateOrderStatus } from "../action/orderAction";

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orderList: [],
    selectedOrder: null,
    loading: false,
    error: null,
    updateLoading: false,
    updateSuccess: false,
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

      // Update Order Status
      .addCase(updateOrderStatus.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
        state.updateSuccess = false;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.updateSuccess = true;
        // Update the selected order with new data
        state.selectedOrder = action.payload;
        // Update the order in the list if it exists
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
      });
  },
});

export const { clearSelectedOrder, clearUpdateStatus } = orderSlice.actions;
export default orderSlice.reducer;