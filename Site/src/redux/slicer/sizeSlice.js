import { createSlice } from "@reduxjs/toolkit";
import { getSizes, getSizeById, createSize, updateSize, deleteSize } from "../action/sizeAction";

const sizeSlice = createSlice({
  name: "sizes",
  initialState: {
    sizeList: [],
    selectedSize: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedSize: (state) => {
      state.selectedSize = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSizes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSizes.fulfilled, (state, action) => {
        state.loading = false;
        state.sizeList = action.payload;
      })
      .addCase(getSizes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSizeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSizeById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSize = action.payload;
      })
      .addCase(getSizeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSize.fulfilled, (state, action) => {
        state.loading = false;
        state.sizeList.push(action.payload);
      })
      .addCase(createSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSize.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.sizeList.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.sizeList[index] = action.payload;
        }
      })
      .addCase(updateSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteSize.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSize.fulfilled, (state, action) => {
        state.loading = false;
        state.sizeList = state.sizeList.filter(s => s.id !== action.payload);
      })
      .addCase(deleteSize.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedSize, clearError } = sizeSlice.actions;
export default sizeSlice.reducer;